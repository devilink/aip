import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.metrics.pairwise import cosine_similarity
import joblib
import os

class AgriculturalMatchmaker:
    """
    AI/ML Module to match Investors with Farming Projects based on:
    - Crop type (Categorical)
    - Historical yield (Numerical)
    - Land size (Numerical)
    - Environmental score (Numerical)
    - Risk factor (Numerical)
    """
    def __init__(self):
        # We use a ColumnTransformer to handle both categorical and numerical data
        self.preprocessor = ColumnTransformer(
            transformers=[
                ('num', StandardScaler(), ['land_size_acres', 'historical_yield_score', 'environmental_score', 'risk_factor']),
                ('cat', OneHotEncoder(handle_unknown='ignore'), ['crop_type'])
            ])
        self.is_fitted = False
        self.project_data = None
        self.project_features_matrix = None

    def fit_projects(self, projects_df: pd.DataFrame):
        """
        Fits the preprocessor on the current database of projects and transforms them.
        projects_df should contain columns:
        ['id', 'crop_type', 'land_size_acres', 'historical_yield_score', 'environmental_score', 'risk_factor']
        """
        # Fit and transform project data
        self.project_features_matrix = self.preprocessor.fit_transform(projects_df)
        self.project_data = projects_df.copy()
        self.is_fitted = True

    def get_recommendations(self, investor_profile: dict, top_n: int = 5):
        """
        Given an investor profile, returns the top N recommended projects.
        investor_profile could look like:
        {
            'preferred_crop_type': 'Wheat',
            'target_land_size': 50.0,
            'expected_yield': 8.5,
            'preferred_environmental_score': 9.0,
            'risk_tolerance': 3
        }
        """
        if not self.is_fitted:
            raise ValueError("Model is not fitted with project data yet.")

        # Convert investor preference into a DataFrame format matching the projects
        investor_df = pd.DataFrame([{
            'crop_type': investor_profile.get('preferred_crop_type', 'Any'),
            'land_size_acres': investor_profile.get('target_land_size', 10.0),
            'historical_yield_score': investor_profile.get('expected_yield', 5.0),
            'environmental_score': investor_profile.get('preferred_environmental_score', 5.0),
            'risk_factor': investor_profile.get('risk_tolerance', 3)
        }])

        # Transform investor profile using the fitted preprocessor
        investor_vector = self.preprocessor.transform(investor_df)

        # Calculate Cosine Similarity between Investor preferences and all projects
        similarities = cosine_similarity(investor_vector, self.project_features_matrix).flatten()

        # Get top N project indices
        top_indices = similarities.argsort()[-top_n:][::-1]

        # Fetch the actual project data and their match scores
        recommendations = []
        for idx in top_indices:
            project = self.project_data.iloc[idx].to_dict()
            match_score = float(similarities[idx]) * 100 # Convert to percentage
            recommendations.append({
                "project_id": project['id'],
                "match_score": round(match_score, 2),
                "project_details": project
            })

        return recommendations

    def save_model(self, filepath="model_pipeline.pkl"):
        """Save the preprocessor for deployment."""
        if self.is_fitted:
            joblib.dump(self.preprocessor, filepath)

    def load_model(self, filepath="model_pipeline.pkl"):
        """Load the preprocessor if it exists."""
        if os.path.exists(filepath):
            self.preprocessor = joblib.load(filepath)
            self.is_fitted = True

# --- Dummy Usage Example ---
if __name__ == "__main__":
    # Dummy data
    projects_df = pd.DataFrame([
        {'id': 1, 'crop_type': 'Wheat', 'land_size_acres': 100, 'historical_yield_score': 8.5, 'environmental_score': 7.0, 'risk_factor': 2},
        {'id': 2, 'crop_type': 'Corn', 'land_size_acres': 50, 'historical_yield_score': 6.0, 'environmental_score': 8.5, 'risk_factor': 4},
        {'id': 3, 'crop_type': 'Soybeans', 'land_size_acres': 200, 'historical_yield_score': 9.2, 'environmental_score': 6.0, 'risk_factor': 3},
    ])

    investor_pref = {
        'preferred_crop_type': 'Wheat',
        'target_land_size': 120,
        'expected_yield': 8.0,
        'preferred_environmental_score': 7.5,
        'risk_tolerance': 2
    }

    matchmaker = AgriculturalMatchmaker()
    matchmaker.fit_projects(projects_df)
    
    print("Recommendations:")
    recs = matchmaker.get_recommendations(investor_pref, top_n=2)
    for r in recs:
        print(f"Project ID: {r['project_id']} | Match Score: {r['match_score']}%")
