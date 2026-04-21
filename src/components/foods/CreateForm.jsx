import { useState } from "react";
import {
  Button,
  FormControl,
  Link,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function CreateForm({ type, onEdit }) {
  const [category, setCategory] = useState("");
  const handleChange = (event) => {
    setCategory(event.target.value);
  };
  const navigate = useNavigate();
  console.log("types", onEdit);

  return (
    <div>
      <form
        style={{
          gap: 20,
          display: "flex",
          flexDirection: "column",
          marginTop: 10,
        }}
        onSubmit={(e) => {
          e.preventDefault();

          if (type === "edit") {
            console.log("Submit Edit form");
          } else {
            console.log("Submit Save form");
          }
        }}
      >
        <div
          style={{
            width: "50%",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <TextField
            name="nama"
            placeholder="Masukan Nama"
            variant="standard"
            size="medium"
            disabled={type === "detail"}
          ></TextField>
          <TextField
            name="price"
            placeholder="Masukan Harga"
            variant="standard"
            size="medium"
            disabled={type === "detail"}
          ></TextField>
          <FormControl variant="standard" sx={{ minWidth: 120 }}>
            {/* <InputLabel id="demo-simple-select-standard-label">Category</InputLabel> */}
            <Select
              labelId="demo-simple-select-standard-label"
              id="demo-simple-select-standard"
              value={category}
              onChange={handleChange}
              label="Category"
              style={{ height: 35 }}
              displayEmpty
              disabled={type === "detail"}
            >
              <MenuItem value={""} disabled>
                Category
              </MenuItem>
              <MenuItem value={"main_course"}>Main Course</MenuItem>
              <MenuItem value={"dessert"}>Dessert</MenuItem>
              <MenuItem value={"appetizer"}>Appetizer</MenuItem>
            </Select>
          </FormControl>
          <TextField
            name="stock"
            placeholder="Stock"
            variant="outlined"
            size="small"
            disabled={type === "detail"}

            // sx={{width:"50px"}}
          ></TextField>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "end",
            flexDirection: "row",
            gap: 10,
          }}
        >
          <Button
            type="submit"
            variant="contained"
            sx={{
              background: "linear-gradient(180deg, #3b5bdb 0%, #2f4ac0 100%)",
            }}
            onClick={() => {
              if (type === "detail") {
                onEdit();
              }
            }}
          >
            {type === "detail" ? "Edit" : "Save"}
          </Button>
          <Button
            variant="contained"
            sx={{
              background: "red",
            }}
            onClick={() => navigate("/foods")}
          >
            Close
          </Button>
        </div>
      </form>
    </div>
  );
}
