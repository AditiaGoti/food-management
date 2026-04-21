import {
  Box,
  Button,
  FormControl,
  Input,
  InputAdornment,
  Modal,
  Typography,
} from "@mui/material";
import PaidIcon from "@mui/icons-material/Paid";
import { useState } from "react";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  border: "2px solid transparent",
  boxShadow: 24,
  p: 4,
  borderRadius: 5,
};
export default function PirceFilter() {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  return (
    <div>
      <Button
        variant="contained"
        sx={{ background: "linear-gradient(180deg, #3b5bdb 0%, #2f4ac0 100%)" }}
        onClick={handleOpen}
      >
        Price Range
      </Button>
      <Modal
        open={open}
        // onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography sx={{ fontWeight: 900, marginBottom: 2 }}>
            Price Range
          </Typography>
          <div style={{ display: "flex", flexDirection: "row", gap: 10 }}>
            <FormControl variant="standard">
              <Input
                id="input-with-icon-adornment"
                placeholder="From"
                style={{ height: 35 }}
                startAdornment={
                  <InputAdornment position="start">
                    <PaidIcon />
                  </InputAdornment>
                }
              />
            </FormControl>
            -
            <FormControl variant="standard">
              <Input
                id="to"
                placeholder="To"
                style={{ height: 35 }}
                startAdornment={
                  <InputAdornment position="start">
                    <PaidIcon />
                  </InputAdornment>
                }
              />
            </FormControl>
          </div>
          <div style={{ display: "flex", flexDirection: "row", gap: 10, justifyContent:"end", marginTop:20 }}>
            <Button
              variant="contained"
              sx={{
                background: "linear-gradient(180deg, #3b5bdb 0%, #2f4ac0 100%)",
              }}
              // onClick={handleOpen}
            >
              Apply
            </Button>
               <Button
              variant="contained"
              sx={{ 
                background: "red",
              }}
              onClick={handleClose}
            >
              Close
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}
