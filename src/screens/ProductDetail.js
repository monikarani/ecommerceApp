import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
  ScrollView,Modal
} from "react-native";
import { useSelector } from "react-redux";
import ProductOptionsScreen from "./ProductOptionsScreen";
const { width } = Dimensions.get("window");



export default function ProductDetail() {
    const {productDetail} = useSelector(state => state.ProcductReducer);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showOptions, setShowOptions] = useState(false); // modal toggle
  return (
    <View style={styles.container}>
      {/* Top Bar */}
     

      <ScrollView>
        {/* Image Carousel */}
        <FlatList
          data={[productDetail]}
          keyExtractor={(item, index) => index.toString()}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={(e) => {
            const slide = Math.round(e.nativeEvent.contentOffset.x / width);
            setActiveIndex(slide);
          }}
          renderItem={({ item }) => (
            <Image source={{ uri: item?.image }} style={styles.mainImage} />
          )}
        />

        <Text style={styles.productTitle}>{`${productDetail?.title}`}</Text>

        <View style={styles.actionRow}>
          <TouchableOpacity>
            <Text style={styles.actionText}>♡ Wishlist</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.actionText}>↗ Share</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.price}>{`₹${productDetail?.price}`}</Text>
          {/* <Text style={styles.originalPrice}>₹1,449</Text> */}
          {/* <Text style={styles.discount}>4% off</Text> */}
        </View>
        <Text style={styles.rating}>
          ⭐ {productDetail?.rating?.rate} ({productDetail?.rating?.count} reviews)
        </Text>
        <Text style={styles.description}>{`Description`}</Text>

         <Text style={styles.descriptionText}>{`${productDetail?.description}`}</Text>
          <View style={styles.bottomSpace}/>
    
      </ScrollView>
 <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.cartBtn}  onPress={() => setShowOptions(true)} >
          <Text style={styles.cartText}>🛒 Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyBtn}>
          <Text style={styles.buyText}>Buy Now ▶</Text>
        </TouchableOpacity>
      </View>
       {/* Modal for Product Options */}
      <Modal
        visible={showOptions}
        animationType="slide"
        transparent
        onRequestClose={() => setShowOptions(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Close button */}
            <TouchableOpacity
              onPress={() => setShowOptions(false)}
              style={styles.closeBtn}
            >
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>✕</Text>
            </TouchableOpacity>

            <ScrollView>
              <ProductOptionsScreen />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
  },
  topIcons: { flexDirection: "row" },

  mainImage: { width: width, height: 400, resizeMode: "contain" },
  dots: { flexDirection: "row", justifyContent: "center", marginVertical: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, marginHorizontal: 4 },

  sectionTitle: { fontSize: 16, fontWeight: "600", margin: 10 },
  similarImage: {
    width: 70,
    height: 100,
    borderRadius: 6,
    marginHorizontal: 6,
  },

  productTitle: { fontSize: 18, fontWeight: "600", margin: 10 },
  actionRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginHorizontal: 10,
    marginBottom: 10,
  },
  actionText: { marginRight: 20, fontSize: 14, color: "#444" },

  priceRow: { flexDirection: "row", alignItems: "center", marginLeft: 10 },
  price: { fontSize: 20, fontWeight: "bold", marginRight: 8 },
  originalPrice: {
    fontSize: 14,
    textDecorationLine: "line-through",
    color: "#888",
    marginRight: 8,
  },
  discount: { fontSize: 14, color: "green" },

  offer: { marginLeft: 10, marginTop: 6, color: "#6A1B9A" },
  rating: { marginLeft: 10, marginTop: 4, fontSize: 14 },
  description:{ marginLeft: 10, marginTop: 4, fontWeight: "bold" },
  descriptionText: { marginLeft: 10, marginTop: 4, color: "#444" },
  cod: { marginLeft: 10, marginTop: 4, fontWeight: "500" },
  delivery: { marginLeft: 10, marginTop: 4, color: "#444" },

  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderColor: "#eee",
    padding: 10,
    backgroundColor: "#fff",
  },
  cartBtn: {
    flex: 1,
    marginRight: 6,
    borderWidth: 1,
    borderColor: "#6A1B9A",
    borderRadius: 6,
    padding: 12,
    alignItems: "center",
  },
  cartText: { color: "#6A1B9A", fontWeight: "600" },

  buyBtn: {
    flex: 1,
    marginLeft: 6,
    backgroundColor: "#6A1B9A",
    borderRadius: 6,
    padding: 12,
    alignItems: "center",
  },
  buyText: { color: "#fff", fontWeight: "600" },
  bottomSpace:{height:25},
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: "80%",
    padding: 12,
  },
  closeBtn: {
    alignSelf: "flex-end",
    padding: 8,
  },
});
