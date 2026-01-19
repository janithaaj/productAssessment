import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import ProductCard from '../../components/productCards/index';
import ProductImage from '../../assets/images/product_image.png'; 
const HomeScreen = () => {
  return (
    <ScrollView style={styles.homeMainContainer}>
      <ProductCard
        ProductImage={ProductImage}
        ProductName="Product 1"
        productDescription="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sagittis nunc vel justo faucibus, id iaculis neque pulvinar."
        productOnPress={() => console.log('Product 1 clicked')}
      />
      <ProductCard
        ProductImage={ProductImage}
        ProductName="Product 2"
        productDescription="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sagittis nunc vel justo faucibus, id iaculis neque pulvinar."
        productOnPress={() => console.log('Product 2 clicked')}
      />
      <ProductCard
        ProductImage={ProductImage}
        ProductName="Product 1"
        productDescription="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sagittis nunc vel justo faucibus, id iaculis neque pulvinar."
        productOnPress={() => console.log('Product 1 clicked')}
      />
      <ProductCard
        ProductImage={ProductImage}
        ProductName="Product 1"
        productDescription="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sagittis nunc vel justo faucibus, id iaculis neque pulvinar."
        productOnPress={() => console.log('Product 1 clicked')}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  homeMainContainer: {
    flex: 1,
    backgroundColor: '#eee',
    paddingHorizontal: 10,
  },
});

export default HomeScreen;
