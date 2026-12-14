```mermaid
flowchart TD
    A[Restaurant Staff] --> B[Google Forms]
    B --> C[Google Sheets]
    C --> D[Google Apps Script]
    D --> E{Transaction Valid?}
    E -->|No| F[Validation Errors]
    E -->|Yes| G[Calculation Engine]
    G --> H[Inventory Management]
    G --> I[Food Costing and Pricing]
    G --> J[Business Dashboard]
    K[Daily Scheduled Trigger] --> D
    G -->|Daily Report| L[Structured Business Data]
    L --> M[OpenAI API]
    M --> N[AI Management Report]
    N --> O[AI Reports Sheet]
    N --> P[Automated Email]
    O --> Q[Management Review]
    P --> Q

    classDef input fill:#174c45,color:#ffffff,stroke:#174c45
    classDef process fill:#e8f5e9,color:#174c45,stroke:#388e3c
    classDef ai fill:#e8eaf6,color:#283593,stroke:#3949ab
    classDef output fill:#fff3cd,color:#664d03,stroke:#c9a45d
    classDef error fill:#fce8e6,color:#a61b1b,stroke:#d93025

    class A,B input
    class C,D,E,G,K,L process
    class M,N ai
    class H,I,J,O,P,Q output
    class F error
```
