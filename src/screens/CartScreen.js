import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { useDispatch, useSelector } from 'react-redux';
import { ACTION_TYPES } from '../actions/actionTypes';
import { useNavigation } from '@react-navigation/native';
import { NAV_SCREEN_NAME } from '../utils';

const { width } = Dimensions.get('window');

const CartScreen = () => {
      const dispatch = useDispatch();
          const navigation = useNavigation();

            const {cartItems,totalPrice} = useSelector(state => state.ProcductReducer);

  return (
    <ScrollView style={styles.container}>
      {/* Step Progress Bar */}
   <View style={styles.stepContainer}>
  {/* Step 1 */}
  <View style={styles.stepWrapper}>
    <View style={[styles.stepNumber, styles.activeStep]}>
      <Text style={[styles.stepNumberText, styles.activeStepText]}>1</Text>
    </View>
    <Text style={styles.stepLabel}>Cart</Text>
  </View>

  {/* Line 1 */}
  <View style={styles.stepLine} />

  {/* Step 2 */}
  <View style={styles.stepWrapper}>
    <View style={styles.stepNumber}>
      <Text style={styles.stepNumberText}>2</Text>
    </View>
    <Text style={styles.stepLabel}>Review</Text>
  </View>

  {/* Line 2 */}
  <View style={styles.stepLine} />

  {/* Step 3 */}
  <View style={styles.stepWrapper}>
    <View style={styles.stepNumber}>
      <Text style={styles.stepNumberText}>3</Text>
    </View>
    <Text style={styles.stepLabel}>Payment</Text>
  </View>
</View>

      {/* Delivery Location */}
      <View style={styles.deliveryRow}>
        <Text style={styles.deliveryText}>Delivery at Haryana - 132001</Text>
        <TouchableOpacity>
          <Text style={styles.changeText}>Change</Text>
        </TouchableOpacity>
      </View>

      {/* Info Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          Save ₹29 with Only wrong/defect item returns
        </Text>
      </View>

    <FlatList
        data={cartItems}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
        <View>
         <View style={styles.itemContainer} key={item.id}>
            <Image
              source={{ uri: item?.image }}
              style={styles.productImage}
            />
            <View style={styles.productDetails}>
              <Text style={styles.productTitle} numberOfLines={2}>
                {item?.title}
              </Text>
              <View style={styles.priceRow}>
                <Text style={styles.discountedPrice}>₹{item?.price.toFixed(2)}</Text>
                <Text style={styles.originalPrice}>₹1,676</Text>
                <Text style={styles.discountText}>2% Off</Text>
              </View>
              <Text style={{color:'white'}}>Size: XL   |   Qty: 1</Text>
              <Text style={styles.deliveryDate}>Estimated Delivery by Friday, 10th Oct</Text>
            </View>
          </View>
                {/* Wishlist / Remove */}
      <View style={styles.actionRow}>
        {/* <TouchableOpacity>
          <Text style={styles.actionText}>❤️ Move to Wishlist</Text>
        </TouchableOpacity> */}
        <TouchableOpacity onPress={() => {
          // Handle remove action
                       dispatch({ type: ACTION_TYPES.REMOVE_FROM_CART, payload: item.id });
          if(cartItems.length<=1){

            navigation.navigate(NAV_SCREEN_NAME.PRODUCT_LIST)
          }
        }
        }>
          <Text style={styles.actionText}>Remove</Text>
        </TouchableOpacity>
      </View>
        </View>
          )}         
          extraData={[...cartItems]}
    />
    
     

      {/* Price Details */}
      <View style={styles.priceDetails}>
        <Text style={styles.sectionTitle}>{`Price Details (${cartItems?.length} Item)`}</Text>
        <View style={styles.priceRow}>
          <Text>Total Product Price</Text>
          <Text>{`₹${totalPrice?.toFixed(0)}`}</Text>
        </View>
       
        <View style={[styles.priceRow, { marginTop: 5 }]}>
          <Text style={styles.totalLabel}>Order Total</Text>
          <Text style={styles.totalAmount}>{`₹${totalPrice?.toFixed(2)}`}</Text>
        </View>
      </View>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <Text style={styles.finalAmount}>{`₹${totalPrice?.toFixed(2)}`}</Text>
        <TouchableOpacity style={styles.continueButton}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },

  activeStep: {
    borderColor: '#6200ee',
    backgroundColor: '#fff',
  },
  stepNumberText: {
    color: '#ccc',
    fontWeight: 'bold',
  },
  activeStepText: {
    color: '#6200ee',
  },
 stepContainer: {
  flexDirection: 'row',
  alignItems: 'center', // vertically centers circles & lines
  justifyContent: 'space-between',
  marginVertical: 20,
  width: '80%',
  alignSelf: 'center',
},
stepWrapper: {
  alignItems: 'center',
  width: 40, // width of step item
},
stepNumber: {
  width: 40,
  height: 40,
  borderRadius: 20,
  borderWidth: 2,
  borderColor: '#ccc',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#fff',
},
activeStep: {
  borderColor: '#6200ee',
},
stepNumberText: {
  fontWeight: 'bold',
  color: '#ccc',
},
activeStepText: {
  color: '#6200ee',
},
stepLabel: {
  fontSize: 12,
  marginTop: 4,
  textAlign: 'center',
  width: 50,
},
stepLine: {
  flex: 1,
  height: 2,
  backgroundColor: '#ccc',
  marginBottom: 20,
//   marginHorizontal: 5, // spacing between circle and line
},


  deliveryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  deliveryText: {
    fontSize: 16,
  },
  changeText: {
    color: '#6200ee',
    fontWeight: 'bold',
  },
  banner: {
    backgroundColor: '#e6f4ea',
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  bannerText: {
    color: 'green',
    fontSize: 14,
  },
  itemContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  productImage: {
    width: width * 0.3,
    height: width * 0.4,
    borderRadius: 5,
    marginRight: 10,
    resizeMode: 'contain',
  },
  productDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productTitle: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 4,
  },
  discountedPrice: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  originalPrice: {
    textDecorationLine: 'line-through',
    color: 'white',
  },
  discountText: {
    color: 'white',
    fontWeight: '600',
  },
  deliveryDate: {
    color: 'white',
    fontSize: 12,
  },
  actionRow: {
    alignSelf: 'flex-end',
    // justifyContent: 'space-between',
    marginBottom: 20,
  },
  actionText: {
    color: '#6200ee',
    fontWeight: '500',
  },
  priceDetails: {
    padding: 10,
    backgroundColor: '#f6f6f6',
    borderRadius: 6,
    marginBottom: 20,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10,
  },
  totalLabel: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  totalAmount: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  discountNote: {
    marginTop: 8,
    color: 'green',
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#ddd',
    paddingVertical: 10,
  },
  finalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  continueButton: {
    backgroundColor: '#800080',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  continueText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
