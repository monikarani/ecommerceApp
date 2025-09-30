import React, { useEffect, } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from "react-native";
import * as authDispatcher from '../actions/authDispatcher';
import { connect, useDispatch,useSelector } from 'react-redux';
import { bindActionCreators } from 'redux';
import { useNavigation } from '@react-navigation/native';
import { NAV_SCREEN_NAME } from "../utils";
import { ACTION_TYPES } from "../actions/actionTypes";
const { width } = Dimensions.get("window");
const CARD_WIDTH = width / 2 - 20; // 2 columns with spacing


 const  ProductList=(props)=> {
  const { actions } = props;
  const productList = useSelector(state => state.ProcductReducer.productData);
  const dispatch = useDispatch();
  const navigation = useNavigation();
useEffect(() => {
          actions.productListApi({},(result)=>{


    })
    // Any side effects or data fetching can be done here
  }, []);
  const renderItem = (item ) => (
    <TouchableOpacity style={styles.card} onPress={() => {
        dispatch({ type:ACTION_TYPES.PRODUCT_DETAIL, payload: item });
        navigation.navigate(NAV_SCREEN_NAME.PRODUCT_DETAIL)
        }}>
      <Image source={{ uri: item?.image }} style={styles.image} />
      <Text numberOfLines={2} style={styles.title}>
        {item?.title}
      </Text>
      <View style={styles.priceRow}>
        <Text style={styles.price}>₹{item?.price}</Text>
        <Text style={styles.originalPrice}>₹{item?.originalPrice}</Text>
      </View>
      <Text style={styles.rating}>
        ⭐ {item.rating.rate} ({item?.rating.count} reviews)
      </Text>
      <Text style={styles.freeDelivery}>Free Delivery</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
     

      {/* Product Grid */}
      <FlatList
        data={productList.length>0?productList:[]}
        renderItem={({item})=>renderItem(item)}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ padding: 8 }}
      />

      {/* Bottom Navigation */}
      {/* <View style={styles.bottomNav}>
        <Text>🏠 Home</Text>
        <Text>📂 Categories</Text>
        <Text>🛍️ Mall</Text>
        <Text>🎥 Video Finds</Text>
        <Text>📦 My Orders</Text>
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, 
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center"
 },




  card: {
    width: CARD_WIDTH,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginVertical: 7,
    marginHorizontal: 6,
    padding: 8,
    elevation: 2,
  },
  image: {
    width: "100%",
    height: 160,
    borderRadius: 8,
    resizeMode: "contain",
  },
  title: { fontSize: 14, fontWeight: "500", marginVertical: 4 },
  priceRow: { flexDirection: "row", alignItems: "center" },
  price: { fontWeight: "bold", fontSize: 14, marginRight: 4 },
  originalPrice: {
    fontSize: 12,
    textDecorationLine: "line-through",
    color: "#888",
    marginRight: 4,
  },
  discount: { fontSize: 12, color: "green" },
  rating: { fontSize: 12, marginTop: 4 },
  freeDelivery: { fontSize: 12, color: "#555" },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fafafa",
  },
});
 
  const mapDispatchToProps = (dispatch) => ({
    actions: bindActionCreators({ ...authDispatcher }, dispatch),

  });
  
  export default connect(null, mapDispatchToProps)( ProductList);
