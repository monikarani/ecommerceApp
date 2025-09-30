import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { NAV_SCREEN_NAME } from "../utils";
import { ACTION_TYPES } from "../actions/actionTypes";

const { width } = Dimensions.get("window");

const sizes = ["XL", "XXL", "XXXL", "S", "M", "L"];

const ProductOptionsScreen = () => {
        const {productDetail} = useSelector(state => state.ProcductReducer);
          const navigation = useNavigation();
          const dispatch = useDispatch();

  const [selectedSize, setSelectedSize] = useState(null);
  const [easyReturn, setEasyReturn] = useState(true);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Select Size */}
      <Text style={styles.heading}>Select Size</Text>
      <View style={styles.sizeContainer}>
        {sizes.map((size) => (
          <TouchableOpacity
            key={size}
            style={[
              styles.sizeButton,
              selectedSize === size && styles.sizeSelected,
            ]}
            onPress={() => setSelectedSize(size)}
          >
            <Text
              style={[
                styles.sizeText,
                selectedSize === size && styles.sizeTextSelected,
              ]}
            >
              {size}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Easy Returns */}
      <View style={styles.returnContainer}>
        <Text style={styles.heading}>Do you want Easy Returns?</Text>
        <TouchableOpacity
          style={[styles.returnBox, easyReturn && styles.returnSelected]}
          onPress={() => setEasyReturn(true)}
        >
          <Text style={styles.returnLabel}>YES</Text>
          <Text style={styles.returnDesc}>All issue easy returns allowed</Text>
          <Text style={styles.price}>{`₹${productDetail?.price}`}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.returnBox, !easyReturn && styles.returnSelected]}
          onPress={() => setEasyReturn(false)}
        >
          <Text style={styles.returnLabel}>NO</Text>
          <Text style={styles.returnDesc}>
            Only wrong/defect item returns allowed
          </Text>
          <Text style={styles.price}>{`₹${productDetail?.price}`}</Text>
          <Text style={styles.offer}>Special Offer | Save ₹0</Text>
        </TouchableOpacity>
      </View>

      {/* Add to Cart */}
      <TouchableOpacity style={styles.cartButton} onPress={() => {
        dispatch({ type:ACTION_TYPES.ADD_TO_CART, payload: productDetail });
        navigation.navigate(NAV_SCREEN_NAME.CART_SCREEN)
        }}>
        <Text style={styles.cartText}>Add to Cart</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
    flexGrow: 1,
  },
  heading: {
    fontSize: 16,
    fontWeight: "600",
    marginVertical: 8,
  },
  sizeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 10,
  },
  sizeButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    margin: 5,
  },
  sizeSelected: {
    borderColor: "#9C27B0",
    backgroundColor: "#f3e5f5",
  },
  sizeText: {
    fontSize: 14,
    color: "#333",
  },
  sizeTextSelected: {
    color: "#9C27B0",
    fontWeight: "bold",
  },
  returnContainer: {
    marginVertical: 16,
  },
  returnBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 12,
    marginVertical: 8,
  },
  returnSelected: {
    borderColor: "#9C27B0",
    backgroundColor: "#f3e5f5",
  },
  returnLabel: {
    fontWeight: "700",
    fontSize: 14,
    color: "#333",
  },
  returnDesc: {
    fontSize: 13,
    color: "#666",
    marginVertical: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 4,
  },
  offer: {
    fontSize: 12,
    color: "green",
    marginTop: 2,
  },
  cartButton: {
    backgroundColor: "#9C27B0",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  cartText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default ProductOptionsScreen;
