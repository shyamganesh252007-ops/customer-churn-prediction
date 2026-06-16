import pandas as pd
import numpy as np
import os
import joblib
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score, confusion_matrix, roc_curve, precision_recall_curve
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier, AdaBoostClassifier
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
from xgboost import XGBClassifier

# Constants
DATA_PATH = "data/telco_churn_dataset.csv"
MODEL_DIR = "models/"

# Global preprocessors
scaler = StandardScaler()
label_encoders = {}

def load_data():
    if not os.path.exists(DATA_PATH):
        raise FileNotFoundError(f"Dataset not found at {DATA_PATH}")
    return pd.read_csv(DATA_PATH)

def preprocess_data(df, is_training=True):
    global scaler, label_encoders
    df = df.copy()
    
    # Handle missing values
    df.ffill(inplace=True)
    
    # Drop duplicates
    if is_training:
        df.drop_duplicates(inplace=True)
        
    # Drop CustomerID as it's not a feature
    if 'CustomerID' in df.columns:
        df = df.drop('CustomerID', axis=1)
        
    categorical_cols = ['Gender', 'ContractType', 'InternetServiceType', 'PaymentMethod']
    numeric_cols = ['Age', 'Tenure', 'MonthlyCharges', 'TotalCharges', 'CustomerSupportCalls', 'SatisfactionScore']
    
    # Encode categorical features
    for col in categorical_cols:
        if col in df.columns:
            if is_training:
                le = LabelEncoder()
                df[col] = le.fit_transform(df[col])
                label_encoders[col] = le
            else:
                if col in label_encoders:
                    # Handle unseen categories gracefully if needed
                    le = label_encoders[col]
                    df[col] = df[col].apply(lambda x: x if x in le.classes_ else le.classes_[0])
                    df[col] = le.transform(df[col])
    
    # Scale numeric features
    if is_training:
        df[numeric_cols] = scaler.fit_transform(df[numeric_cols])
        # Save preprocessors
        os.makedirs(MODEL_DIR, exist_ok=True)
        joblib.dump(scaler, os.path.join(MODEL_DIR, 'scaler.pkl'))
        joblib.dump(label_encoders, os.path.join(MODEL_DIR, 'label_encoders.pkl'))
    else:
        # Load preprocessors if not in memory
        if not label_encoders:
            try:
                scaler = joblib.load(os.path.join(MODEL_DIR, 'scaler.pkl'))
                label_encoders = joblib.load(os.path.join(MODEL_DIR, 'label_encoders.pkl'))
            except FileNotFoundError:
                pass # Fallback or handle error
        df[numeric_cols] = scaler.transform(df[numeric_cols])
        
    return df

def get_algorithm(algo_name, params=None):
    if params is None:
        params = {}
        
    algorithms = {
        'Logistic Regression': LogisticRegression(**params),
        'Decision Tree': DecisionTreeClassifier(**params),
        'Random Forest': RandomForestClassifier(**params),
        'SVM': SVC(probability=True, **params),
        'KNN': KNeighborsClassifier(**params),
        'Gradient Boosting': GradientBoostingClassifier(**params),
        'XGBoost': XGBClassifier(use_label_encoder=False, eval_metric='logloss', **params),
        'AdaBoost': AdaBoostClassifier(**params)
    }
    
    return algorithms.get(algo_name)

def train_model(algo_name, params=None):
    df = load_data()
    
    # Basic split
    X = df.drop('Churn', axis=1)
    y = df['Churn']
    
    X_processed = preprocess_data(X, is_training=True)
    
    X_train, X_test, y_train, y_test = train_test_split(X_processed, y, test_size=0.2, random_state=42)
    
    model = get_algorithm(algo_name, params)
    if not model:
        raise ValueError(f"Algorithm {algo_name} not supported.")
        
    model.fit(X_train, y_train)
    
    # Predictions
    y_pred = model.predict(X_test)
    y_pred_proba = model.predict_proba(X_test)[:, 1] if hasattr(model, "predict_proba") else y_pred
    
    # Calculate metrics
    metrics = {
        'accuracy': float(accuracy_score(y_test, y_pred)),
        'precision': float(precision_score(y_test, y_pred)),
        'recall': float(recall_score(y_test, y_pred)),
        'f1': float(f1_score(y_test, y_pred)),
        'roc_auc': float(roc_auc_score(y_test, y_pred_proba))
    }
    
    # Cross Validation Score
    cv_scores = cross_val_score(model, X_processed, y, cv=5)
    metrics['cv_score_mean'] = float(cv_scores.mean())
    
    # Confusion Matrix
    cm = confusion_matrix(y_test, y_pred).tolist()
    
    # ROC Curve Data
    fpr, tpr, _ = roc_curve(y_test, y_pred_proba)
    roc_data = [{'fpr': float(f), 'tpr': float(t)} for f, t in zip(fpr, tpr)][::5] # Subsample for frontend
    
    # Feature Importance (if applicable)
    feature_importance = {}
    if hasattr(model, 'feature_importances_'):
        importances = model.feature_importances_
        feature_importance = {col: float(imp) for col, imp in zip(X.columns, importances)}
    elif hasattr(model, 'coef_'):
        importances = np.abs(model.coef_[0])
        feature_importance = {col: float(imp) for col, imp in zip(X.columns, importances)}
        
    # Sort feature importance
    if feature_importance:
        feature_importance = dict(sorted(feature_importance.items(), key=lambda item: item[1], reverse=True))

    # Save model
    model_filename = f"{algo_name.replace(' ', '_').lower()}.pkl"
    joblib.dump(model, os.path.join(MODEL_DIR, model_filename))
    
    return {
        'metrics': metrics,
        'confusion_matrix': cm,
        'roc_curve': roc_data,
        'feature_importance': feature_importance,
        'model_filename': model_filename
    }

def get_prediction(customer_data, algo_name="Random Forest"):
    df = pd.DataFrame([customer_data])
    X_processed = preprocess_data(df, is_training=False)
    
    model_filename = f"{algo_name.replace(' ', '_').lower()}.pkl"
    model_path = os.path.join(MODEL_DIR, model_filename)
    
    if not os.path.exists(model_path):
        # Fallback to load default or raise error
        raise FileNotFoundError(f"Model {algo_name} not found. Please train it first.")
        
    model = joblib.load(model_path)
    
    churn_prob = float(model.predict_proba(X_processed)[0][1]) if hasattr(model, "predict_proba") else float(model.predict(X_processed)[0])
    
    # Risk Category
    if churn_prob < 0.2:
        risk_category = "Low Risk"
    elif churn_prob < 0.5:
        risk_category = "Medium Risk"
    elif churn_prob < 0.8:
        risk_category = "High Risk"
    else:
        risk_category = "Critical Risk"
        
    confidence = float(np.max(model.predict_proba(X_processed)[0])) if hasattr(model, "predict_proba") else 0.95
        
    return {
        'churn_probability': round(churn_prob * 100, 2),
        'risk_category': risk_category,
        'confidence_score': round(confidence * 100, 2)
    }

def get_analytics():
    df = load_data()
    # Basic analytics
    total_customers = len(df)
    churned_customers = len(df[df['Churn'] == 1])
    active_customers = total_customers - churned_customers
    retention_rate = (active_customers / total_customers) * 100
    
    # Revenue at risk
    revenue_at_risk = float(df[df['Churn'] == 1]['MonthlyCharges'].sum())
    monthly_revenue = float(df['MonthlyCharges'].sum())
    
    return {
        'total_customers': total_customers,
        'active_customers': active_customers,
        'churned_customers': churned_customers,
        'retention_rate': round(retention_rate, 2),
        'revenue_at_risk': round(revenue_at_risk, 2),
        'monthly_revenue': round(monthly_revenue, 2)
    }
