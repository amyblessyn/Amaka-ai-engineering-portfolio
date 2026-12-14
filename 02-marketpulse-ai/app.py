# ============================================================
# PROJECT: SMART AI KITCHEN - MarketPulse AI
# MODULE: AI-Powered Customer Feedback and Marketing Intelligence
# ORGANIZATION: Mama's Kitchen (Demonstration Business)
# DEVELOPED BY: Group 12
# PROGRAM: TechCrush Prompt Engineering Capstone Project
# COUNTRY: Nigeria
# YEAR: 2026
#
# DESCRIPTION:
# An AI-powered business intelligence application that analyzes
# customer feedback, classifies sentiment, identifies business
# challenges, recommends improvements and generates marketing
# content using Google Gemini AI.
#
# TECHNOLOGIES:
# Python, Streamlit, Pandas, Google Gemini API,
# JSON, OpenPyXL and Python-Dotenv.
#
# PROMPT ENGINEERING TECHNIQUES:
# Role prompting, contextual prompting, structured output,
# classification, constraint-based prompting, grounding,
# prompt injection protection and AI output validation.
#
# SECURITY:
# API credentials are loaded through environment variables
# or entered privately through the application interface.
#
# RESPONSIBLE AI:
# All AI-generated recommendations and marketing content
# require human review and approval.
#
# DATA:
# The default customer feedback dataset is simulated
# for educational and demonstration purposes.
# ============================================================

import os, json, io
import pandas as pd
import streamlit as st
from dotenv import load_dotenv
from google import genai
from google.genai import types
from pathlib import Path
ROOT=Path(__file__).resolve().parent
load_dotenv(ROOT/'.env')
st.set_page_config(page_title='MarketPulse AI',page_icon='📊',layout='wide')
st.title('MarketPulse AI')
st.caption('Customer feedback → business intelligence → marketing | Group 12')
key=st.sidebar.text_input('Gemini API key',value=os.getenv('GEMINI_API_KEY',''),type='password')
model=st.sidebar.text_input('Gemini model',value=os.getenv('GEMINI_MODEL','gemini-3.5-flash-lite'))
business=st.text_input('Business name','SMART AI KITCHEN')
menu=st.text_area('Approved menu and offers','Jollof rice, fried rice, chicken, egusi soup. No approved discounts.')
upload=st.file_uploader('Upload feedback (CSV or Excel)',type=['csv','xlsx'])
try:
    df=(pd.read_csv(upload) if upload.name.lower().endswith('.csv') else pd.read_excel(upload)) if upload else pd.read_csv(ROOT/'Customer_Feedback.csv')
except Exception as e:
    st.error(f'Cannot read file: {e}'); st.stop()
st.caption('Uploaded data' if upload else 'SIMULATED demonstration data')
if df.empty or len(df)>200:
    st.error('Use 1–200 feedback rows per analysis.'); st.stop()
column=st.selectbox('Review text column',list(df.columns),index=list(df.columns).index('Review') if 'Review' in df.columns else 0)
reviews=[str(x).strip() for x in df[column].dropna() if str(x).strip()]
if not reviews: st.error('No reviews found.'); st.stop()
st.metric('Reviews available',len(reviews))
st.dataframe(pd.DataFrame({'Review':reviews}),width="stretch")
mode=st.selectbox('Task',['Full business intelligence report','Feedback analysis','Seven-day marketing plan'])
if st.button('Generate AI analysis',type='primary'):
    if not key: st.error('Enter your Gemini API key in the sidebar.'); st.stop()
    st.session_state.pop('result',None)
    try:
        with st.spinner('Analyzing feedback with Gemini…'):
            client=genai.Client(api_key=key)
            payload={'business':business,'approved_menu':menu,'task':mode,'simulated':upload is None,'reviews':[{'id':i+1,'text':r[:4000]} for i,r in enumerate(reviews)]}
            response=client.models.generate_content(model=model,contents=json.dumps(payload,ensure_ascii=False),config=types.GenerateContentConfig(system_instruction=(ROOT/'SKILL.md').read_text(encoding='utf-8'),response_mime_type='application/json'))
            result=json.loads(response.text)
            labels=result['classifications']; ids=[x['id'] for x in labels]
            if sorted(ids)!=list(range(1,len(reviews)+1)) or any(x['sentiment'] not in ['Positive','Neutral','Negative'] for x in labels): raise ValueError('AI returned incomplete or invalid classifications. Retry.')
            st.session_state['result']=(result,payload)
    except Exception as e:
        st.error(f"Analysis failed: {type(e).__name__}: {e}")
if 'result' in st.session_state:
    r,p=st.session_state['result']; st.subheader('Results — '+p['business']); st.caption('Simulated dataset' if p['simulated'] else 'Uploaded dataset')
    labels=pd.DataFrame(r['classifications']); counts=labels['sentiment'].value_counts().reindex(['Positive','Neutral','Negative'],fill_value=0)
    for c,(label,n) in zip(st.columns(3),counts.items()): c.metric(label,f'{n/len(labels):.1%}',f'{n} reviews',delta_color='off')
    st.bar_chart(counts); st.write(r['summary']); st.subheader('Business recommendations')
    for item in r['recommendations']: st.write('• '+str(item))
    st.subheader('Customer preferences and issues'); st.write(r['insights'])
    st.subheader('Marketing calendar — drafts for approval'); calendar=pd.DataFrame(r['calendar']); st.dataframe(calendar,width="stretch")
    st.subheader('Review classifications'); st.dataframe(labels,width="stretch")
    report=f"# MarketPulse AI — {p['business']}\n\nDataset: {'Simulated' if p['simulated'] else 'Uploaded'}\n\n"+ '\n'.join(f'{k}: {v} ({v/len(labels):.1%})' for k,v in counts.items())+'\n\n'+r['summary']+'\n\n'+ '\n'.join(map(str,r['recommendations']))+'\n\n'+str(r['insights'])+'\n\n'+calendar.to_csv(index=False)
    st.download_button('Download management report',report,'MarketPulse_Report.md')
    st.download_button('Download marketing calendar',calendar.to_csv(index=False).encode('utf-8-sig'),'Marketing_Calendar.csv')
    st.download_button('Download classified feedback',labels.to_csv(index=False).encode('utf-8-sig'),'Classified_Feedback.csv')
    st.caption('AI outputs require human review. No posts are published automatically.')
