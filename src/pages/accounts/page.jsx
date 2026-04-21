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
export default function Accounts() {
  //   const { data, isLoading } = useFoods()

  //   if (isLoading) return <p>Loading...</p>
  const columnsHeader = [
    { id: "name", label: "Name", minWidth: 170 },
    { id: "email", label: "Email", minWidth: 200 },
    {
      id: "role",
      label: "Role",
      minWidth: 120,
    },
    {
      id: "status",
      label: "Status",
      minWidth: 120,
    },
  ];
  const rows = [
    {
      id: 1,
      name: "Aditia Goti",
      email: "aditia@example.com",
      role: "Admin",
      status: "Active",
    },
    {
      id: 2,
      name: "Budi Santoso",
      email: "budi@example.com",
      role: "User",
      status: "Inactive",
    },
    {
      id: 3,
      name: "Siti Aminah",
      email: "siti@example.com",
      role: "User",
      status: "Active",
    },
    {
      id: 4,
      name: "Rizky Pratama",
      email: "rizky@example.com",
      role: "Moderator",
      status: "Active",
    },
  ];

  const [category, setCategory] = useState("");

  const handleChange = (event) => {
    setCategory(event.target.value);
  };

  return (
    <div>
      <h2>User Table</h2>
      {/* {data?.map((food) => (
        <div key={food.id}>
          {food.title} - ${food.price}
        </div>
      ))} */}
      <div
        className="bg-white my-2 p-2 flex flex-row"
        style={{ justifyContent: "end", borderRadius: 10, gap: 20 }}
      >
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
            <MenuItem value={"active"}>Active</MenuItem>
            <MenuItem value={"inactive"}>Inactive</MenuItem>
          </Select>
        </FormControl>
        <SearchComponents />
        <Button
          variant="outlined"
          sx={{ color: "#354cb4", border: "1px solid #354cb4" }}
          href="/users/create"
        >
          Add New User
        </Button>
      </div>
      <Tables columns={columnsHeader} rows={rows} url={"detail-users"} />
    </div>
  );
}
