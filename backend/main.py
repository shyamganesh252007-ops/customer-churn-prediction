from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import ml_pipeline

app = FastAPI(title="Customer Churn Prediction API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TrainRequest(BaseModel):
    algorithm: str
    params: dict = None

class PredictionRequest(BaseModel):
    Age: int
    Gender: str
    Tenure: int
    MonthlyCharges: float
    TotalCharges: float
    ContractType: str
    InternetServiceType: str
    PaymentMethod: str
    CustomerSupportCalls: int
    SatisfactionScore: int
    model_name: str = "Random Forest"

@app.get("/")
def read_root():
    return {"message": "Welcome to the Customer Churn Prediction API"}

@app.post("/api/train")
def train_model_endpoint(request: TrainRequest):
    try:
        result = ml_pipeline.train_model(request.algorithm, request.params)
        return {"status": "success", "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/predict")
def predict_endpoint(request: PredictionRequest):
    try:
        # Convert Pydantic model to dict, excluding model_name for the features
        customer_data = request.dict(exclude={"model_name"})
        result = ml_pipeline.get_prediction(customer_data, request.model_name)
        
        # Simple AI Recommendation Engine Logic based on Risk
        risk = result["risk_category"]
        if risk == "Low Risk":
            recommendation = "Customer is stable. Maintain current communication cadence."
        elif risk == "Medium Risk":
            recommendation = "Engage with personalized feature updates to increase product usage."
        elif risk == "High Risk":
            recommendation = "Offer a 15% discount on a 1-year contract renewal to secure loyalty."
        else:
            recommendation = "URGENT: Assign a dedicated success manager. Offer immediate 20% discount and waive next month's fee."
            
        result["recommendation"] = recommendation
        
        # Estimate Business Impact
        result["revenue_impact"] = request.MonthlyCharges * 12 # Annualized impact
        
        return {"status": "success", "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/analytics")
def analytics_endpoint():
    try:
        result = ml_pipeline.get_analytics()
        return {"status": "success", "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/models")
def list_models():
    try:
        models = []
        if os.path.exists("models/"):
            for f in os.listdir("models/"):
                if f.endswith(".pkl") and f not in ["scaler.pkl", "label_encoders.pkl"]:
                    models.append(f.replace(".pkl", "").replace("_", " ").title())
        return {"status": "success", "data": models}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
