import { useState } from "react";
import BreadcrumbsLayout from "../../../components/BreadCrumbsLayout";
import { Typography } from "@mui/material";
import CreateForm from "../../../components/foods/createForm";
import { Link } from "react-router-dom";

export default function Page() {
  const breadcrumbs = [
    <Link underline="hover" key="2" color="inherit" to="/foods">
      Foods Table
    </Link>,
    <Typography key="3" sx={{ color: "text.primary" }}>
      Add New Menu
    </Typography>,
  ];
  const [category, setCategory] = useState("");

  const handleChange = (event) => {
    setCategory(event.target.value);
  };
  return (
    <div style={{ width: "60%" }}>
      <BreadcrumbsLayout breadcrumbs={breadcrumbs} />
      <div style={{ backgroundColor: "white", padding: 20, marginTop: 10 }}>
        Add New Menu
        <CreateForm type={"create"} />
      </div>
    </div>
  );
}
