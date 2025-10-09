import { Image } from 'expo-image';
import { StyleSheet, View, Text, Animated } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { ICategoryItem } from '@/interfaces/category/ICategoryItem';
import { useGetCategoriesQuery } from '@/services/categoryService';
import LoadingOverlay from '@/components/LoadingOverlay';
import { router } from 'expo-router';
import ScrollView = Animated.ScrollView;
import CategoryCard from '@/components/CategoryCard';

export default function HomeScreen() {

    const { data: categories, isLoading } = useGetCategoriesQuery();

    const handleEdit = (itemId: number) => {
        router.replace({
            pathname: '/update',
            params: { id: itemId },
        });
    };

    const onDelete = (id: number) => {
        console.log('Delete item', id);
    };


    const goToCategoryProducts = (id: number, name: string) => {
        router.push({
            pathname: '/products',
            params: { categoryId: String(id), title: name },
        });
    };

    return (
        <>
            <LoadingOverlay visible={isLoading} />

            <View className={'pt-20'}>
                <Text className={'font-bold color-amber-800 text-3xl text-center'}>
                    Категорії
                </Text>
            </View>

            <View className="flex-1">
                <ScrollView style={{ width: '100%' }}>
                    <View
                        style={{ width: '93%', alignSelf: 'center' }}
                        className=" my-4 gap-4 flex flex-row flex-wrap justify-between"
                    >
                        {categories?.map((x) => (
                            <CategoryCard
                                key={x.id}
                                category={x}
                                onDelete={onDelete}

                                onPress={() => goToCategoryProducts(x.id, x.name)}
                            />
                        ))}
                    </View>
                </ScrollView>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    listContainer: {
        gap: 12,
        paddingBottom: 20,
        paddingTop: 64,
        paddingHorizontal: 16,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#eee',
        padding: 10,
        borderRadius: 12,
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 8,
        marginRight: 12,
    },
    name: {
        fontSize: 18,
        fontWeight: '600',
        flex: 1,
    },
    editButton: {
        backgroundColor: '#007AFF',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
    },
    editText: {
        color: '#fff',
        fontWeight: '600',
    },
});
