from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for all origins

# Define the absolute path to your Excel file
DATASET_PATH = r"C:\Users\Itumeleng Prince\OneDrive - University of Johannesburg\Documents\p\ABSA_SME\src\ML_model\a_Dataset_CreditScoring.xlsx"

# Global variables to store the trained model, scaler, and the preprocessed test data
classifier = None
scaler = None
X_test_processed = None  # Store the processed X_test data

def train_model():
    """
    Loads data, trains the model, and returns the trained classifier, scaler,
    and the preprocessed X_test data.
    This function will be called once when the Flask app starts.
    """
    global classifier, scaler, X_test_processed
    try:
        print(f"Attempting to load dataset from: {DATASET_PATH}")
        dataset = pd.read_excel(DATASET_PATH)
        print("Dataset loaded successfully.")

        # Data Preparation
        dataset = dataset.drop('ID', axis=1)
        dataset = dataset.fillna(dataset.mean())

        # Train Test Split
        y = dataset.iloc[:, 0].values
        X = dataset.iloc[:, 1:28].values
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)

        # Scaling the features
        scaler = StandardScaler()
        X_train = scaler.fit_transform(X_train)
        X_test_processed = scaler.transform(X_test)  # Store the transformed X_test

        # Risk Model Building
        classifier = LogisticRegression()
        classifier.fit(X_train, y_train)
        print("Model trained successfully.")
        return classifier, scaler, X_test_processed
    except FileNotFoundError:
        print(f"Error: The file '{DATASET_PATH}' was not found. Please check the path.")
        return None, None, None
    except Exception as e:
        print(f"An error occurred during model training: {e}")
        return None, None, None

# Train the model once when the application starts
classifier, scaler, X_test_processed = train_model()

@app.route('/get_credit_scores', methods=['GET'])
def get_credit_scores():
    """
    API endpoint to calculate and return a list of individual credit scores.
    """
    if classifier is None or scaler is None or X_test_processed is None:
        return jsonify({"error": "Model not trained or data not loaded. Check server logs."}), 500

    try:
        # Get prediction probabilities for the preprocessed test data
        predictions = classifier.predict_proba(X_test_processed)

        # Create DataFrame for probabilities
        df_prediction_prob = pd.DataFrame(predictions, columns=['prob_0', 'prob_1'])

        # Credit Score Calculation for each prediction
        # Map prob_1 (probability of default) to credit score range 300-850
        df_prediction_prob['Credit_Score'] = 850 - (df_prediction_prob['prob_1'] * (850 - 300))
        df_prediction_prob['Credit_Score'] = df_prediction_prob['Credit_Score'].clip(lower=300, upper=850)

        # Convert the 'Credit_Score' column to a list and return a sample
        # Return the first 20 scores to avoid overwhelming the browser
        individual_credit_scores = df_prediction_prob['Credit_Score'].tolist()
        return jsonify({"credit_scores": individual_credit_scores[0:20]})
    except Exception as e:
        print(f"Error during credit score calculation: {e}")
        return jsonify({"error": "Failed to calculate credit scores."}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)