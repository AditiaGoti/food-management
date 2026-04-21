import {
  Button,
  FormControl,
  Input,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import SearchComponents from "../../components/SearchComponents";
import Tables from "../../components/Tables";
import { useState } from "react";
import PirceFilter from "../../components/PriceFilter";
export default function Foods() {
  //   const { data, isLoading } = useFoods()

  //   if (isLoading) return <p>Loading...</p>
  const columnsHeader = [
    { id: "name", label: "Food Name", minWidth: 170 },
    { id: "category", label: "Category", minWidth: 120 },
    {
      id: "price",
      label: "Price (Rp)",
      minWidth: 150,
      align: "right",
      format: (value) => value.toLocaleString("id-ID"),
    },
    {
      id: "stock",
      label: "Stock",
      minWidth: 100,
      align: "right",
    },
    // {
    //   id: 'action',
    //   label: 'Action',
    //   minWidth: 100,
    //   align: 'right',
    // },
  ];

  const rows = [
    {
      id: 1,
      name: "Nasi Goreng",
      category: "Main Course",
      price: 25000,
      stock: 10,
    },
    {
      id: 2,
      name: "Nasi Goreng Ayam",
      category: "Main Course",
      price: 25000,
      stock: 10,
    },
    {
      id: 3,
      name: "Nasi Goreng Kambing",
      category: "Main Course",
      price: 30000,
      stock: 10,
    },
    {
      id: 4,
      name: "Nasi Goreng Seafood",
      category: "Main Course",
      price: 45000,
      stock: 10,
    },
    {
      id: 5,
      name: "Mie Ayam",
      category: "Main Course",
      price: 20000,
      stock: 5,
    },
    {
      id: 6,
      name: "Mie Ayam Bakso",
      category: "Main Course",
      price: 25000,
      stock: 5,
    },
    {
      id: 7,
      name: "Mie Ayam Jamur",
      category: "Main Course",
      price: 35000,
      stock: 5,
    },
  ];

  const [category, setCategory] = useState("");

  const handleChange = (event) => {
    setCategory(event.target.value);
  };

  return (
    <div>
      <h2>Foods Table</h2>
      {/* {data?.map((food) => (
        <div key={food.id}>
          {food.title} - ${food.price}
        </div>
      ))} */}
      <div
        className="bg-white my-2 p-2 flex flex-row"
        style={{ justifyContent: "end", borderRadius: 10, gap: 20 }}
      >
        <PirceFilter />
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
          >
            <MenuItem value={""} disabled>
              Category
            </MenuItem>
            <MenuItem value={"main_course"}>Main Course</MenuItem>
            <MenuItem value={"dessert"}>Dessert</MenuItem>
            <MenuItem value={"appetizer"}>Appetizer</MenuItem>
          </Select>
        </FormControl>
        <SearchComponents />
        <Button
          variant="outlined"
          sx={{ color: "#354cb4", border: "1px solid #354cb4" }}
          href="/foods/create"
        >
          Add New Menu
        </Button>
      </div>
      <Tables columns={columnsHeader} rows={rows} url={"detail-foods"} />
    </div>
  );
}
