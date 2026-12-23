# Customer Service Conversation Sample

## SMART AI KITCHEN — WhatsApp AI Chatbot

**Developer:** Amaka Blessing Ejibendu  
**Project Role:** Team Lead and Primary Technical Contributor  
**Test Date:** 23 December 2026  
**Business:** Mama's Kitchen & Catering Services  
**AI Model:** Gemini 3.5 Flash Lite  
**Communication Channel:** WhatsApp  
**Automation Platform:** Make.com  

---

## 1. Test Objective

The objective of this test was to evaluate the chatbot's ability to:

- Respond professionally to customer enquiries.
- Identify the business correctly.
- Present approved menu items and prices.
- Maintain conversation memory across multiple messages.
- Calculate accurate food subtotals.
- Identify missing order information.
- Avoid recording incomplete or unconfirmed orders.

The following conversations are reconstructed summaries of the practical tests. They are not presented as verbatim execution logs.

---

## 2. Test Scenario A — Customer Greeting

### Customer Message

> Good morning. Is this Mama's Kitchen?

### AI Response

> Good morning, Amaka! Yes, this is Mama's Kitchen & Catering Services. How can I help you today?

### Evaluation

| Evaluation Criteria | Result |
|---|---|
| Correct business identification | Passed |
| Professional greeting | Passed |
| Personalized customer interaction | Passed |
| Appropriate response to enquiry | Passed |

### Implementation Evidence

![Customer Greeting](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/03-whatsapp-customer-greeting.png)

---

## 3. Test Scenario B — Menu and Pricing Enquiry

### Customer Intent

The customer requests the available meals and their corresponding prices.

### AI Output Summary

The chatbot presented the following approved menu:

| Meal | Unit Price (NGN) |
|---|---:|
| Jollof rice | 1650 |
| Fried rice | 2000 |
| Chicken rice | 2500 |
| Egusi soup and swallow | 3000 |
| Vegetable soup and swallow | 3500 |
| Grilled chicken | 3000 |

### Evaluation

- All six approved meals were presented.
- All six selling prices were correct.
- No unauthorized meals were introduced.
- No unauthorized discounts were offered.

**Observed menu pricing accuracy: 100% (6/6).**

### Implementation Evidence

![Menu and Pricing](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/04-whatsapp-menu-and-pricing.png)

---

## 4. Test Scenario C — Initial Food Order

### Customer Message

> I would like to order two portions of Jollof rice.

### AI Response Summary

The chatbot identified the selected meal, calculated the food subtotal and requested additional fulfilment information.

| Meal | Quantity | Unit Price (NGN) | Subtotal (NGN) |
|---|---:|---:|---:|
| Jollof rice | 2 | 1650 | 3300 |

**Food subtotal: NGN 3,300.**

### Information Still Required

- Pickup or delivery method.
- Requested date.
- Requested time.
- Delivery address, if applicable.
- Special instructions.
- Final customer confirmation.

The order was not yet eligible for confirmed order recording.

---

## 5. Test Scenario D — Conversation Memory and Order Modification

### Customer Message

> Please add one portion of grilled chicken to my order. How much is everything?

### AI Response Summary

The chatbot retained the previous Jollof rice order and added the requested grilled chicken.

The updated order was calculated as follows:

| Meal | Quantity | Unit Price (NGN) | Subtotal (NGN) |
|---|---:|---:|---:|
| Jollof rice | 2 | 1650 | 3300 |
| Grilled chicken | 1 | 3000 | 3000 |
| **Total** | **3** | | **6300** |

**Updated food subtotal: NGN 6,300.**

The chatbot continued requesting the missing fulfilment information rather than treating the modified order as confirmed.

### Evaluation

| Evaluation Criteria | Result |
|---|---|
| Retention of previous meal | Passed |
| Retention of previous quantity | Passed |
| Addition of new meal | Passed |
| Correct unit prices | Passed |
| Correct individual subtotals | Passed |
| Correct total food subtotal | Passed |
| Identification of missing information | Passed |

### Implementation Evidence

![Conversation Memory](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/05-whatsapp-conversation-memory.png)

---

## 6. Technical Processing Workflow

The customer service conversation is processed through the following stages:

1. The customer sends a WhatsApp message.
2. Twilio forwards the message to the Make.com webhook.
3. The workflow retrieves available conversation history from the Data Store.
4. The Customer Service AI Assistant analyses the latest message and previous conversation.
5. Gemini generates a customer-facing response.
6. The workflow updates the conversation history.
7. The backend AI extracts structured order information.
8. The JSON Parser processes the structured output.
9. Conditional routing determines whether the order qualifies for recording.
10. Twilio sends the customer-facing response through WhatsApp.

Incomplete and unconfirmed orders are not eligible for confirmed order recording.

---

## 7. Prompt Engineering Techniques Demonstrated

| Technique | Application |
|---|---|
| Role prompting | Defines the AI as a restaurant customer service assistant |
| Context injection | Supplies previous conversation history |
| Knowledge grounding | Restricts responses to the approved menu |
| Constraint-based prompting | Prevents unauthorized prices and discounts |
| Multi-turn prompting | Maintains order details across messages |
| Conditional reasoning | Identifies missing order information |
| Calculation instructions | Guides quantity and subtotal calculations |
| Output control | Produces concise WhatsApp-friendly responses |
| Dual AI architecture | Separates customer communication from structured data extraction |

---

## 8. Observed Results

| Metric | Result |
|---|---|
| Approved menu items correctly presented | 6/6 |
| Approved prices correctly presented | 6/6 |
| Initial order subtotal | NGN 3,300 |
| Updated order subtotal | NGN 6,300 |
| Conversation memory | Passed in selected test |
| Multiple-meal order modification | Passed |
| Missing information identification | Passed |
| Customer-facing communication | Passed |

These results demonstrate successful performance in the selected practical scenarios. They do not establish universal AI calculation accuracy or production reliability.

---

## 9. Business Benefits

The demonstrated capabilities can support:

- Faster responses to customer enquiries.
- Consistent menu and pricing communication.
- Reduced repetitive customer service tasks.
- Improved food order collection.
- Reduced manual order entry errors.
- Improved customer experience.
- More organized order processing.

These are anticipated operational benefits rather than measured commercial performance improvements.

---

## 10. Limitations and Future Improvements

- Menu prices are maintained within the AI instructions.
- Stock availability is not verified in real time.
- Financial calculations require independent validation for production use.
- Conversation memory requires additional testing under concurrent requests.
- Live payment verification is not integrated.
- Live delivery tracking is not integrated.
- Human oversight remains necessary for exceptional customer requests.

Future improvements may include dynamic inventory integration, centralized menu management, deterministic price calculations and enhanced conversation state management.

---

**Designed, implemented, tested and documented by Amaka Blessing Ejibendu.**

[View Implementation Screenshots](../screenshots/README.md)

[Return to Sample Outputs](README.md)

[Return to WhatsApp AI Chatbot Project](../README.md)
