import { useState } from "react";
import BreadcrumbsLayout from "../../../components/BreadCrumbsLayout";
import { Typography } from "@mui/material";
import CreateForm from "../../../components/foods/createForm";
import { Link } from "react-router-dom";

export default function DetailPage({ id }) {
  const types = "detail";
  const [mode, setMode] = useState("detail");
  console.log("type", types);
  const breadcrumbs = [
    <Link underline="hover" key="2" color="inherit" to="/foods">
      Foods Table
    </Link>,
    <Typography key="3" sx={{ color: "text.primary" }}>
      Detail Menu
    </Typography>,
  ];
  const handleModeEdit = () => {
    setMode("edit");
    console.log("change mode edit");
  };
  return (
    <div style={{ width: "60%" }}>
      <BreadcrumbsLayout breadcrumbs={breadcrumbs} />
      <div style={{ backgroundColor: "white", padding: 20, marginTop: 10 }}>
        Detail Menu
        <CreateForm type={mode} onEdit={handleModeEdit} />
      </div>
    </div>
  );
}
