import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import { useNavigate } from "react-router-dom";



export default function Cards({ CardID, category, description, price, rating, image, title }) {
 const navigate = useNavigate();
    return (
  <Card sx={{ maxWidth: 345, margin: 2, display: "flex", flexDirection: "column", height: 400 }}>
  <CardActionArea sx={{ flexGrow: 1 }}>
    <CardMedia
      component="img"
      height="180"
      image={image}
      alt={title}
      sx={{ objectFit: "contain" }}
    />
    <CardContent>
      <Typography gutterBottom variant="h6" component="div" noWrap>
        {title}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: "text.secondary",
          display: "-webkit-box",
          WebkitLineClamp: 3,   // 👈 max 3 lines
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {description}
      </Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        Price: ${price}
      </Typography>
      <Typography variant="body2">⭐ {rating}</Typography>
    </CardContent>
  </CardActionArea>

  {/* 👇 Button hamesha neeche rahega */}
  <CardActions sx={{ mt: "auto" }}>
    <Button size="small" color="primary" onClick={() => navigate("/singleproduct/:id".replace(":id", CardID))}>
      View Details
    </Button>
    <Button size="small" color="secondary">
      Buy Now
    </Button>
  </CardActions>
</Card>


  );
}
