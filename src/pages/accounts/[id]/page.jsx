import { useState } from "react";
import BreadcrumbsLayout from "../../../components/BreadCrumbsLayout";
import { Typography } from "@mui/material";
import AccountForm from "../../../components/account/AccountForm";
import { Link } from "react-router-dom";

export default function DetailPageUsers({ id }) {
  const types = "detail";
  const [mode, setMode] = useState("detail");
  console.log("type", types);
  const breadcrumbs = [
    <Link underline="hover" key="2" color="inherit" to="/accounts">
      User Table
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
        Detail User
        <AccountForm type={mode} onEdit={handleModeEdit} />
      </div>
    </div>
  );
}
