import duckdb
import os
from app.config.settings import settings

class DuckDBQueryExecutor:
    def __init__(self, upload_dir: str = settings.UPLOAD_DIR):
        self.upload_dir = upload_dir

    def execute_query_plan(self, dataset_id: str, filename: str, query_plan: dict) -> list:
        filepath = os.path.join(self.upload_dir, f"{dataset_id}{os.path.splitext(filename)[1]}")
        if not os.path.exists(filepath):
            raise FileNotFoundError("Dataset file not found.")
            
        sql = query_plan.get("sql")
        if not sql:
            raise ValueError("No SQL found in query plan.")
            
        # Connect to DuckDB and create a view for the CSV
        con = duckdb.connect()
        try:
            # read_csv_auto is incredibly fast and avoids loading into RAM
            con.execute(f"CREATE VIEW dataset AS SELECT * FROM read_csv_auto('{filepath}')")
            
            # Execute LLM generated query
            result_df = con.execute(sql).df()
        except Exception as e:
            raise RuntimeError(f"Failed to execute query: {e}")
        finally:
            con.close()
            
        # Replace Nan with None
        result_df = result_df.fillna("")
                
        return result_df.to_dict(orient="records")

query_executor = DuckDBQueryExecutor()
