import os
import uuid
import pandas as pd
from typing import List

class CSVAdapter:
    def __init__(self, upload_dir: str):
        self.upload_dir = upload_dir
        os.makedirs(self.upload_dir, exist_ok=True)
        

        
    def infer_schema(self, filepath: str) -> dict:
        """Reads CSV and infers column types and samples."""
        try:
            df = pd.read_csv(filepath, nrows=100, encoding='utf-8')
        except UnicodeDecodeError:
            df = pd.read_csv(filepath, nrows=100, encoding='latin1')
        columns = []
        for col in df.columns:
            dtype = str(df[col].dtype)
            if "int" in dtype or "float" in dtype:
                col_type = "number"
            elif "datetime" in dtype:
                col_type = "date"
            else:
                col_type = "text"
                
            sample_values = df[col].dropna().head(3).astype(str).tolist()
            columns.append({
                "name": col,
                "type": col_type,
                "sample_values": sample_values
            })
            
        file_size = os.path.getsize(filepath)
        estimated_row_count = 0
        try:
            # Estimate rows by reading the first 1MB to find average line length
            with open(filepath, "rb") as f:
                head = f.read(1024 * 1024)
                lines_in_mb = head.count(b'\n')
                if lines_in_mb > 0:
                    estimated_row_count = int(lines_in_mb * (file_size / len(head)))
                else:
                    estimated_row_count = len(df)
        except Exception:
            estimated_row_count = -1
            
        return {
            "columns": columns,
            "row_count": estimated_row_count
        }
