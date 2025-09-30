import { Platform, StyleSheet } from 'react-native';
import { Colors, wp, hp, fontScale, fontFamily, COMMON_BOUNDRY_SPACE } from '../utils';

const MENU_ICON_SIZE = 35;
const HEADER_MIN_HEIGHT = hp(8);
const HEADER_TITLE_BAR_HEIGHT = hp(7);

const styles = StyleSheet.create({
  headerBtnContainer: {
    height: hp(3.5),
    padding: 10,
    borderRadius: 20,
    alignSelf: 'center',
  },
  logoStyle:{
    width:160,
    height:70,
    resizeMode:'contain',
    marginTop:Platform.OS=='android'?50:70,
    marginVertical:wp(2)
  },
  agLogoStyle:{
    width:160,
    height:160,
    // resizeMode:'contain',
    marginTop:50,
    marginVertical:wp(2)
  },
  headerBtnText: {
    fontSize: fontScale(12),
    paddingLeft: 5,
    paddingRight: 5,
  },
  headerActionParent: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  headerTitleView: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    marginLeft: MENU_ICON_SIZE + 5,
    marginRight: MENU_ICON_SIZE + 5,
  },
  headerTitleText: {
    color: Colors.FONT_BLACK,
    fontFamily: fontFamily.SemiBold,
    fontSize: fontScale(18),
  },
  switchContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1
  },
  geoTrackText: {
    fontSize: fontScale(12),
    color: Colors.SWITCH_BLUE,
    marginTop: 10
  },
  menuIcon: {
    height: MENU_ICON_SIZE,
    width: MENU_ICON_SIZE,
  },
  headerContainer: {
    flexDirection: "row",
  alignItems: "center",
  paddingVertical: 10,
  paddingHorizontal: 16,
  backgroundColor: "#6200ee",
  },
  headerTopRow: {
    height: HEADER_TITLE_BAR_HEIGHT,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: (HEADER_MIN_HEIGHT / 2) - (HEADER_TITLE_BAR_HEIGHT / 2),
    marginBottom: 10,
  },
  btnText: {
    fontSize: fontScale(18),
    fontFamily: fontFamily.SemiBold,
    color: Colors.COMMON_BLUE,
  },
  drawerButton: {
    width: '100%',
    height: hp(6),
    backgroundColor: Colors.CHAT_GREEN,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backBtnStyle: {
    width: 20,
    height: 20,
    paddingLeft: 18,
    marginLeft: 0,
    resizeMode: 'contain',
  },
  backStyle: {
    width:20,
    height:20,
    padding: 10,
    marginLeft: 0,
    resizeMode: 'contain',
  },
  cartIcontyle:{
    width:30,
    height:30,
    padding: 10,
    marginRight: 0,
    resizeMode: 'contain',
  },
  cartItemCount:{
    position: 'absolute',
    right: 8,
    top: -6,
    fontSize: fontScale(12),
    color: 'red',
    fontWeight: 'bold',
  },
  tabIconStyle: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  circleSelectedTabIconStyle:{alignSelf: 'center', marginTop:Platform.OS=='ios'?wp(8):wp(0), width: 45, height: 45, borderRadius: 23, backgroundColor: '#292a2a', alignItems: 'center',
    justifyContent: 'center' },
  circleTabIconStyle:{ alignSelf: 'center', marginTop:Platform.OS=='ios'?wp(8):wp(0), width: 45, height: 45,alignItems: 'center',
     justifyContent: 'center' },
  drawerContentContainer: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footer:{
    position: 'absolute', bottom: wp(2), borderWidth: 1, 
    marginHorizontal: wp(4), borderRadius: 33,
    height: 66, alignItems: 'center', justifyContent: 'space-evenly', backgroundColor: Colors.TAB_BACKGROUND, borderColor: Colors.TAB_BACKGROUND
  },
  iconStyle:{ width: 24, height: 24, resizeMode: 'contain' },
  agIconStyle:{
    width: 30, height: 30, resizeMode: 'cover',backgroundColor:'transparent'
  }
});
export { styles };
