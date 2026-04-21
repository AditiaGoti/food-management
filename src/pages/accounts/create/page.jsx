import BreadcrumbsLayout from "../../../components/BreadCrumbsLayout";
import { Typography } from "@mui/material";
import { Link } from "react-router-dom";
import AccountForm from "../../../components/account/AccountForm";

export default function CreateUser() {
  const breadcrumbs = [
    <Link underline="hover" key="2" color="inherit" to="/users">
      User Table
    </Link>,
    <Typography key="3" sx={{ color: "text.primary" }}>
      Add New User
    </Typography>
  ];
  return (
    <div style={{ width: "60%" }}>
      <BreadcrumbsLayout breadcrumbs={breadcrumbs} />
      <div style={{ backgroundColor: "white", padding: 20, marginTop: 10 }}>
        Add New User
        <AccountForm type={"create"} />
      </div>
    </div>
  );
}
