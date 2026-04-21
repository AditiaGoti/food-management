import { Search } from "@mui/icons-material";

 export default function SearchComponents(){

    return(
            <div style={{
            flex: 1, maxWidth: 320,
            display: 'flex', alignItems: 'center', gap: 8,
            background: '#f4f6f9',
            borderRadius: 10,
            padding: '0 14px',
            height: 38,
          }}>
            <Search style={{ fontSize: 18, color: '#94a3b8' }} />
            <input
              placeholder="Search..."
              style={{
                border: 'none', background: 'transparent',
                outline: 'none', fontSize: 13, color: '#334155',
                width: '100%',
              }}
            />
          </div> 
    )
 }
 

