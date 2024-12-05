import React from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  ImageSourcePropType,
} from 'react-native';
import PrimaryButton from '../button';

type ProductCardProps = {
  ProductImage: ImageSourcePropType;
  ProductName: string;
  productDescription: string;
  productOnPress: () => void;
};

const ProductCard = ({
  ProductImage,
  ProductName,
  productDescription,
  productOnPress,
}: ProductCardProps) => {
  return (
    <View style={styles.productCard}>
      <View style={styles.productImageWrapper}>
        <Image style={styles.productImage} source={ProductImage} />
      </View>

      <View style={styles.productContentWrapper}>
        <Text style={styles.productTitle}>{ProductName}</Text>
        <Text style={styles.productDescription}>{productDescription}</Text>
        <PrimaryButton buttonText="Add to Cart" onPress={productOnPress} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  productCard: {
    width: '90%',
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    margin: 10,
    flexDirection: 'row',
  },
  productImageWrapper: {
    flex: 0.5,
    flexDirection: 'column',
  },
  productContentWrapper: {
    flex: 0.5,
    flexDirection: 'column',
  },
  productImage: {
    width: 150,
    height: 252,
    borderRadius: 10,
    marginEnd: 10,
  },
  productTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    paddingBottom: 20,
  },
  productDescription: {
    fontWeight: 400,
    fontSize: 12,
    paddingBottom: 40,
  },
});

export default ProductCard;
