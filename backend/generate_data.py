import pandas as pd
import numpy as np
import random
import os

def generate_telco_data(num_samples=2000):
    np.random.seed(42)
    random.seed(42)

    customer_ids = [f"CUST-{i:05d}" for i in range(1, num_samples + 1)]
    ages = np.random.randint(18, 80, num_samples)
    genders = np.random.choice(['Male', 'Female'], num_samples)
    tenure = np.random.randint(1, 72, num_samples)
    
    contract_types = np.random.choice(['Month-to-month', 'One year', 'Two year'], num_samples, p=[0.5, 0.25, 0.25])
    internet_services = np.random.choice(['DSL', 'Fiber optic', 'No'], num_samples, p=[0.3, 0.5, 0.2])
    payment_methods = np.random.choice(['Electronic check', 'Mailed check', 'Bank transfer', 'Credit card'], num_samples)
    
    monthly_charges = []
    for internet in internet_services:
        if internet == 'Fiber optic':
            monthly_charges.append(np.round(np.random.uniform(70, 115), 2))
        elif internet == 'DSL':
            monthly_charges.append(np.round(np.random.uniform(45, 75), 2))
        else:
            monthly_charges.append(np.round(np.random.uniform(18, 25), 2))
            
    total_charges = np.round(np.array(monthly_charges) * tenure + np.random.uniform(-50, 50, num_samples), 2)
    # Ensure no negative total charges
    total_charges = np.maximum(total_charges, monthly_charges)

    support_calls = np.random.randint(0, 10, num_samples)
    
    # Introduce some logic for satisfaction score and churn
    satisfaction_scores = []
    churn_labels = []
    
    for i in range(num_samples):
        churn_prob = 0.1 # Base probability
        
        if contract_types[i] == 'Month-to-month':
            churn_prob += 0.3
        if internet_services[i] == 'Fiber optic':
            churn_prob += 0.1
        if support_calls[i] > 3:
            churn_prob += 0.2
        if tenure[i] < 12:
            churn_prob += 0.15
            
        # Add some random noise
        churn_prob += np.random.uniform(-0.1, 0.1)
        
        is_churn = 1 if churn_prob > 0.5 else 0
        churn_labels.append(is_churn)
        
        if is_churn == 1:
            satisfaction = np.random.randint(1, 4) # 1 to 3
        else:
            satisfaction = np.random.randint(3, 6) # 3 to 5
            
        satisfaction_scores.append(satisfaction)

    df = pd.DataFrame({
        'CustomerID': customer_ids,
        'Age': ages,
        'Gender': genders,
        'Tenure': tenure,
        'MonthlyCharges': monthly_charges,
        'TotalCharges': total_charges,
        'ContractType': contract_types,
        'InternetServiceType': internet_services,
        'PaymentMethod': payment_methods,
        'CustomerSupportCalls': support_calls,
        'SatisfactionScore': satisfaction_scores,
        'Churn': churn_labels
    })

    # Create directories if they don't exist
    os.makedirs('data', exist_ok=True)
    os.makedirs('models', exist_ok=True)
    
    df.to_csv('data/telco_churn_dataset.csv', index=False)
    print("Dataset generated successfully at data/telco_churn_dataset.csv")

if __name__ == "__main__":
    generate_telco_data()
