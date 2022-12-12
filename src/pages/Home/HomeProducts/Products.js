import { Box, Container, Typography } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { products } from "../../../fakeData/fakeData";
import { useStyles } from "../../../styles/Styles";
import Product from "./Product";

const Products = () => {
  const[products , setProduct]= useState([])
  const { featureProducts } = useStyles();
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  // useEffect(() => {
  //   axios
  //     .get("https://safrian.onrender.com/products")
  //     .then(function (response) {
  //       // handle success
  //     //  let allProduct = response.data.data
  //     //  const userProduct = allProduct.filter((word) => word.shop_id == '127');
  //     //   setProducts(userProduct);
  //     setProduct(response)
  //     console.log(response)
       
  //       console.log(response.data.data);
  //     });
  // }, []);

  return (
    <Box>
      <Container className={featureProducts} sx={{overflowX: 'hidden', py : '30px'}}>
        <Typography variant="h4">Our Features</Typography>
        <Slider {...settings}>
          {products.map((product) => (
            <Product key={product.id} product={product} />
          ))}
        </Slider>
      </Container>
    </Box>
  );
};

export default Products;
