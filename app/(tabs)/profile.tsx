import { useData } from '@/contexts/data-context';
import { Page } from '@/components/page';
import type { ProductCategory } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Pressable,
  Text,
  TextInput,
  StyleSheet,
  Modal,
  Alert,
  Image,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useColorScheme } from '@/hooks/use-color-scheme';

const MY_KITCHEN_ID = 'my-kitchen';
const PRIMARY_RED = '#FF3D4C';
const CARD_DARK = '#111827';
const BORDER_DARK = '#1F2937';
const CATEGORIES: ProductCategory[] = ['Appetizer', 'Main', 'Dessert', 'Drink', 'Snack'];

const orders = [
  { id: '#4521', title: 'Jerk chicken plate', status: 'On the way', eta: '12 min' },
  { id: '#4388', title: 'Arepa trio', status: 'Delivered', eta: 'Yesterday' },
];

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const isDark = colorScheme === 'dark';
  const { getProductsByKitchen, addProduct, deleteProduct } = useData();
  const myProducts = getProductsByKitchen(MY_KITCHEN_ID);

  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCategory, setNewCategory] = useState<ProductCategory>('Main');
  const [newImage, setNewImage] = useState('');

  const handleLogout = () => router.replace('/login');

  const handleAddProduct = () => {
    const name = newName.trim();
    const price = parseFloat(newPrice);
    if (!name || isNaN(price) || price <= 0) {
      Alert.alert('Invalid', 'Enter a name and valid price.');
      return;
    }
    addProduct({
      kitchenId: MY_KITCHEN_ID,
      name,
      price,
      category: newCategory,
      image: newImage.trim() || undefined,
    });
    setNewName('');
    setNewPrice('');
    setNewCategory('Main');
    setNewImage('');
    setModalVisible(false);
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Allow access to your photos to pick an image.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setNewImage(result.assets[0].uri);
    }
  };

  const openAddProductModal = () => {
    setNewName('');
    setNewPrice('');
    setNewCategory('Main');
    setNewImage('');
    setModalVisible(true);
  };

  const handleDeleteProduct = (id: string, name: string) => {
    Alert.alert('Delete product', `Remove "${name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteProduct(id) },
    ]);
  };

  const cardStyle = isDark ? { backgroundColor: CARD_DARK, borderColor: BORDER_DARK } : { backgroundColor: '#fff', borderColor: '#E5E7EB' };
  const textColor = isDark ? '#fff' : '#111';
  const mutedColor = isDark ? '#9CA3AF' : '#6B7280';

  return (
    <Page>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: textColor }]}>Profile</Text>

        {/* Profile card: image, name, address, gender, wallet, logout */}
        <View style={[styles.profileCard, cardStyle]}>
          <View style={styles.profileHeader}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop' }}
              style={[styles.avatar, isDark && { borderColor: BORDER_DARK }]}
            />
            <View style={styles.profileMeta}>
              <Text style={[styles.profileName, { color: textColor }]}>Amina</Text>
              <Text style={[styles.muted, { color: mutedColor }, styles.profileTag]}>
                Food lover • Member since 2024
              </Text>
            </View>
          </View>
          <View style={[styles.profileRow, styles.profileRowBorder, isDark ? { borderTopColor: BORDER_DARK } : { borderTopColor: '#F3F4F6' }]}>
            <Ionicons name="location-outline" size={18} color={mutedColor} />
            <Text style={[styles.profileRowText, { color: textColor }]}>
              Uttara, Dhaka 1229
            </Text>
          </View>
          <View style={[styles.profileRow, styles.profileRowBorder, isDark ? { borderTopColor: BORDER_DARK } : { borderTopColor: '#F3F4F6' }]}>
            <Ionicons name="person-outline" size={18} color={mutedColor} />
            <Text style={[styles.profileRowText, { color: textColor }]}>Female</Text>
          </View>
          <View style={[styles.profileRow, styles.profileRowBorder, isDark ? { borderTopColor: BORDER_DARK } : { borderTopColor: '#F3F4F6' }]}>
            <Ionicons name="wallet-outline" size={18} color={mutedColor} />
            <Text style={[styles.bold, { color: textColor }]}>$38</Text>
            <Text style={[styles.muted, { color: mutedColor }]}>wallet balance</Text>
          </View>
          <Pressable
            onPress={handleLogout}
            style={[styles.logoutBtn, isDark && { borderColor: BORDER_DARK }]}
          >
            <Ionicons name="log-out-outline" size={20} color={PRIMARY_RED} />
            <Text style={styles.logoutBtnText}>Log out</Text>
          </Pressable>
        </View>

        {/* My Kitchen Dashboard */}
        <View style={[styles.card, cardStyle]}>
          <View style={styles.dashboardHeader}>
            <Text style={[styles.cardTitle, { color: textColor }]}>My Kitchen – Upload products</Text>
            <Pressable
              onPress={openAddProductModal}
              style={styles.addProductBtn}
            >
              <Ionicons name="add" size={22} color="#fff" />
              <Text style={styles.addProductBtnText}>Add product</Text>
            </Pressable>
          </View>
          {myProducts.length === 0 ? (
            <Text style={[styles.muted, { color: mutedColor }, styles.emptyProducts]}>
              No products yet. Tap "Add product" to upload.
            </Text>
          ) : (
            <View style={styles.productList}>
              {myProducts.map((p) => (
                <View key={p.id} style={[styles.productRow, isDark && { borderTopColor: BORDER_DARK }]}>
                  {p.image ? (
                    <Image source={{ uri: p.image }} style={styles.productThumb} />
                  ) : (
                    <View style={[styles.productThumb, styles.productThumbPlaceholder]}>
                      <Ionicons name="restaurant-outline" size={24} color={mutedColor} />
                    </View>
                  )}
                  <View style={styles.productInfo}>
                    <Text style={[styles.productName, { color: textColor }]}>{p.name}</Text>
                    <Text style={[styles.muted, { color: mutedColor }]}>
                      {p.category} • ${p.price.toFixed(2)}
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => handleDeleteProduct(p.id, p.name)}
                    style={styles.deleteBtn}
                    hitSlop={8}
                  >
                    <Ionicons name="trash-outline" size={22} color={PRIMARY_RED} />
                  </Pressable>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={[styles.card, cardStyle]}>
          <Text style={[styles.cardTitle, { color: textColor }]}>Order list</Text>
          <View style={styles.orderList}>
            {orders.map((order) => (
              <View key={order.id} style={styles.orderRow}>
                <View style={styles.flex1}>
                  <Text style={[styles.bold, { color: textColor }]}>{order.title}</Text>
                  <Text style={[styles.muted, { color: mutedColor }]}>{order.id}</Text>
                </View>
                <View style={styles.orderMeta}>
                  <View style={[styles.badge, isDark && { backgroundColor: 'rgba(59,130,246,0.2)' }]}>
                    <Text style={styles.badgeText}>{order.status}</Text>
                  </View>
                  <Text style={[styles.muted, { color: mutedColor }]}>{order.eta}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.actions}>
          <Link href="/order-list" asChild>
            <Pressable style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>View orders</Text>
            </Pressable>
          </Link>
          <Link href="/order-track" asChild>
            <Pressable style={styles.outlineBtn}>
              <Text style={styles.outlineBtnText}>Track current order</Text>
            </Pressable>
          </Link>
          <Link href="/login" asChild>
            <Pressable style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>Log in</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, isDark && { backgroundColor: CARD_DARK }]}>
            <Text style={[styles.modalTitle, { color: textColor }]}>Add product</Text>
            <TextInput
              placeholder="Product name"
              placeholderTextColor={mutedColor}
              value={newName}
              onChangeText={setNewName}
              style={[styles.input, { color: textColor, borderColor: isDark ? BORDER_DARK : '#E5E7EB' }]}
            />
            <TextInput
              placeholder="Price (e.g. 9.99)"
              placeholderTextColor={mutedColor}
              value={newPrice}
              onChangeText={setNewPrice}
              keyboardType="decimal-pad"
              style={[styles.input, { color: textColor, borderColor: isDark ? BORDER_DARK : '#E5E7EB' }]}
            />
            <Text style={[styles.label, { color: mutedColor }]}>Image (optional)</Text>
            <View style={styles.imageInputRow}>
              <TextInput
                placeholder="Image URL or pick from gallery"
                placeholderTextColor={mutedColor}
                value={newImage}
                onChangeText={setNewImage}
                style={[styles.input, styles.imageInput, { color: textColor, borderColor: isDark ? BORDER_DARK : '#E5E7EB' }]}
              />
              <Pressable
                onPress={pickImage}
                style={[styles.pickImageBtn, isDark && { backgroundColor: BORDER_DARK }]}
              >
                <Ionicons name="images-outline" size={22} color={PRIMARY_RED} />
                <Text style={[styles.pickImageBtnText, { color: PRIMARY_RED }]}>Gallery</Text>
              </Pressable>
            </View>
            {newImage ? (
              <View style={styles.imagePreviewWrap}>
                <Image source={{ uri: newImage }} style={styles.imagePreview} resizeMode="cover" />
                <Pressable onPress={() => setNewImage('')} style={styles.removeImageBtn}>
                  <Ionicons name="close-circle" size={24} color={PRIMARY_RED} />
                </Pressable>
              </View>
            ) : null}
            <View style={styles.categoryWrap}>
              <Text style={[styles.label, { color: mutedColor }]}>Category</Text>
              <View style={styles.categoryRow}>
                {CATEGORIES.map((c) => (
                  <Pressable
                    key={c}
                    onPress={() => setNewCategory(c)}
                    style={[
                      styles.categoryChip,
                      newCategory === c && { backgroundColor: PRIMARY_RED },
                      isDark && newCategory !== c && { backgroundColor: BORDER_DARK },
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryChipText,
                        { color: newCategory === c ? '#fff' : textColor },
                      ]}
                    >
                      {c}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
            <View style={styles.modalActions}>
              <Pressable onPress={() => setModalVisible(false)} style={styles.modalCancel}>
                <Text style={[styles.modalCancelText, { color: textColor }]}>Cancel</Text>
              </Pressable>
              <Pressable onPress={handleAddProduct} style={styles.modalAdd}>
                <Text style={styles.modalAddText}>Add</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </Page>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 32 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    marginBottom: 16,
  },
  profileCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    marginBottom: 20,
    overflow: 'hidden',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: '#E5E7EB',
    backgroundColor: '#F3F4F6',
  },
  profileMeta: { flex: 1, marginLeft: 16 },
  profileName: { fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
  profileTag: { fontSize: 13 },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingLeft: 4,
  },
  profileRowBorder: { borderTopWidth: 1 },
  profileRowText: { fontSize: 15, flex: 1 },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  logoutBtnText: { color: PRIMARY_RED, fontWeight: '700', fontSize: 16 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  muted: { fontSize: 14, color: '#6B7280' },
  bold: { fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  dashboardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 12 },
  addProductBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: PRIMARY_RED,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  addProductBtnText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  emptyProducts: { marginTop: 8 },
  productList: { marginTop: 8 },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  productThumb: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  productThumbPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  productInfo: { flex: 1, minWidth: 0 },
  productName: { fontSize: 16, fontWeight: '600' },
  deleteBtn: { padding: 8 },
  orderList: { marginTop: 12, gap: 12 },
  orderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  flex1: { flex: 1 },
  orderMeta: { alignItems: 'flex-end' },
  badge: { backgroundColor: '#DBEAFE', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, marginBottom: 4 },
  badgeText: { color: PRIMARY_RED, fontWeight: '700', fontSize: 12 },
  actions: { gap: 10 },
  primaryBtn: { backgroundColor: PRIMARY_RED, borderRadius: 16, padding: 16, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  outlineBtn: { borderWidth: 1, borderColor: PRIMARY_RED, borderRadius: 16, padding: 16, alignItems: 'center' },
  outlineBtnText: { color: PRIMARY_RED, fontWeight: '700', fontSize: 16 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
  },
  imageInputRow: { flexDirection: 'row', gap: 10, alignItems: 'center', marginBottom: 12 },
  imageInput: { flex: 1, marginBottom: 0 },
  pickImageBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
  },
  pickImageBtnText: { fontWeight: '600', fontSize: 14 },
  imagePreviewWrap: { position: 'relative', alignSelf: 'flex-start', marginBottom: 12 },
  imagePreview: { width: 80, height: 80, borderRadius: 12 },
  removeImageBtn: { position: 'absolute', top: -8, right: -8 },
  label: { fontSize: 14, marginBottom: 8 },
  categoryWrap: { marginBottom: 20 },
  categoryRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  categoryChip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  categoryChipText: { fontSize: 14, fontWeight: '500' },
  modalActions: { flexDirection: 'row', gap: 12, marginTop: 8 },
  modalCancel: { flex: 1, padding: 14, alignItems: 'center', borderRadius: 12, backgroundColor: '#F3F4F6' },
  modalCancelText: { fontWeight: '600' },
  modalAdd: { flex: 1, padding: 14, alignItems: 'center', borderRadius: 12, backgroundColor: PRIMARY_RED },
  modalAddText: { color: '#fff', fontWeight: '700' },
});
