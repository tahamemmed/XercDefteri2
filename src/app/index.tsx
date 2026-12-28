import { useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const expenses = [
  { id: "1", title: "Market", category: "Ərzaq", amount: 45 },
  { id: "2", title: "Taksi", category: "Nəqliyyat", amount: 20 },
  { id: "3", title: "Restoran", category: "Əyləncə", amount: 80 },
  { id: "4", title: "Supermarket", category: "Ərzaq", amount: 65 },
  { id: "5", title: "Avtobus", category: "Nəqliyyat", amount: 5 },
  { id: "6", title: "Kino", category: "Əyləncə", amount: 30 },
];

const categories = ["Hamısı", "Ərzaq", "Nəqliyyat", "Əyləncə"];

export default function Index() {
  const [selectedCategory, setSelectedCategory] = useState("Hamısı");

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  const filteredExpenses =
    selectedCategory === "Hamısı"
      ? expenses
      : expenses.filter((item) => item.category === selectedCategory);

  const categoryTotals = categories.slice(1).map((category) => ({
    category,
    total: expenses
      .filter((item) => item.category === category)
      .reduce((sum, item) => sum + item.amount, 0),
  }));

  const maxExpense = Math.max(...expenses.map((item) => item.amount));

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Xərc Dəftəri</Text>

      <View style={styles.totalCard}>
        <Text style={styles.totalTitle}>Ümumi xərclər</Text>
        <Text style={styles.totalAmount}>{total} AZN</Text>

        <Text style={styles.categoryTitle}>Kateqoriyalar üzrə:</Text>

        {categoryTotals.map((item) => (
          <View style={styles.categoryRow} key={item.category}>
            <Text style={styles.categoryText}>{item.category}</Text>
            <Text style={styles.categoryAmount}>{item.total} AZN</Text>
          </View>
        ))}
      </View>

      <Text style={styles.listTitle}>Xərclərin siyahısı</Text>

      <View style={styles.filterContainer}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.filterButton,
              selectedCategory === category && styles.activeButton,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === category && styles.activeText,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filteredExpenses.length === 0 ? (
        <Text style={styles.emptyText}>Bu kateqoriyada xərc yoxdur</Text>
      ) : (
        <FlatList
          data={filteredExpenses}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              style={[
                styles.expenseCard,
                item.amount === maxExpense && styles.biggestExpense,
              ]}
            >
              <View>
                <Text style={styles.expenseTitle}>{item.title}</Text>
                <Text style={styles.expenseCategory}>{item.category}</Text>
                {item.amount === maxExpense && (
                  <Text style={styles.biggestLabel}>Ən böyük xərc</Text>
                )}
              </View>

              <Text style={styles.expenseAmount}>{item.amount} AZN</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F5F9",
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#172554",
  },
  totalCard: {
    backgroundColor: "#2563EB",
    padding: 20,
    borderRadius: 18,
    marginBottom: 25,
  },
  totalTitle: {
    color: "#DBEAFE",
    fontSize: 16,
  },
  totalAmount: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    marginVertical: 10,
  },
  categoryTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 12,
    marginBottom: 8,
  },
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 5,
  },
  categoryText: {
    color: "#DBEAFE",
    fontSize: 14,
  },
  categoryAmount: {
    color: "white",
    fontWeight: "bold",
  },
  listTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 15,
  },
  filterContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },
  filterButton: {
    paddingVertical: 10,
    paddingHorizontal: 13,
    borderRadius: 20,
    backgroundColor: "white",
  },
  activeButton: {
    backgroundColor: "#2563EB",
  },
  filterText: {
    color: "#334155",
    fontWeight: "600",
  },
  activeText: {
    color: "white",
  },
  expenseCard: {
    backgroundColor: "white",
    padding: 17,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  biggestExpense: {
    backgroundColor: "#FEE2E2",
    borderWidth: 1,
    borderColor: "#EF4444",
  },
  expenseTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E293B",
  },
  expenseCategory: {
    color: "#64748B",
    marginTop: 5,
  },
  expenseAmount: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2563EB",
  },
  biggestLabel: {
    color: "#DC2626",
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 5,
  },
  emptyText: {
    textAlign: "center",
    color: "#64748B",
    fontSize: 16,
    marginTop: 30,
  },
});
