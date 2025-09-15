import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const { width } = Dimensions.get('window');

const DashboardScreen = ({ navigation }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('3Months');

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        data: [4000, 4500, 6500, 2000, 5500, 5000],
        color: (opacity = 1) => `rgba(134, 65, 244, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(134, 65, 244, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#8641f4',
    },
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f4ff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#000" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <View style={styles.profileContainer}>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileText}>👤</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Create New Invoice Section */}
        <View style={styles.createInvoiceContainer}>
          <TouchableOpacity style={styles.createInvoiceButton}>
            <View style={styles.plusIcon}>
              <Ionicons name="add" size={32} color="#8641f4" />
            </View>
            <Text style={styles.createInvoiceTitle}>Create New Invoice</Text>
            <Text style={styles.createInvoiceSubtitle}>
              Start by creating and sending new invoice
            </Text>
          </TouchableOpacity>
          <Text style={styles.uploadText}>
            Or Upload an existing invoice and set payment reminder
          </Text>
        </View>

        {/* Time Period Section */}
        <View style={styles.timePeriodContainer}>
          <Text style={styles.sectionTitle}>Time Period</Text>
          <Text style={styles.dateRange}>dd:mm:yyyy - dd:mm:yyyy</Text>
          
          <View style={styles.periodButtons}>
            {['1Month', '3Months', '1Year'].map((period) => (
              period === '1Year' ? (
                <View key={period} style={styles.periodWithIcon}>
                  <TouchableOpacity
                    style={[
                      styles.periodButton,
                      selectedPeriod === period && styles.selectedPeriodButton,
                    ]}
                    onPress={() => setSelectedPeriod(period)}
                  >
                    <Text
                      style={[
                        styles.periodButtonText,
                        selectedPeriod === period && styles.selectedPeriodButtonText,
                      ]}
                    >
                      1 Year
                    </Text>
                  </TouchableOpacity>
                  <MaterialCommunityIcons name="crown" size={16} color="#8641f4" style={styles.crownOutsideIcon} />
                </View>
              ) : (
                <TouchableOpacity
                  key={period}
                  style={[
                    styles.periodButton,
                    selectedPeriod === period && styles.selectedPeriodButton,
                  ]}
                  onPress={() => setSelectedPeriod(period)}
                >
                  <Text
                    style={[
                      styles.periodButtonText,
                      selectedPeriod === period && styles.selectedPeriodButtonText,
                    ]}
                  >
                    {period === '1Month' ? '1 Month' : '3 Months'}
                  </Text>
                </TouchableOpacity>
              )
            ))}
          </View>

          <TouchableOpacity style={styles.customButton}>
            <Ionicons name="calendar-outline" size={20} color="#666" />
            <Text style={styles.customButtonText}>Custom</Text>
          </TouchableOpacity>
        </View>

        {/* Earnings Summary */}
        <View style={styles.earningsContainer}>
          <View style={styles.totalEarnings}>
            <Text style={styles.earningsLabel}>Total Earnings</Text>
            <Text style={styles.earningsAmount}>$1,25,000</Text>
          </View>

          <View style={styles.earningsRow}>
            <View style={styles.earningsItem}>
              <Text style={styles.earningsItemLabel}>Payment Awaited</Text>
              <Text style={styles.earningsItemAmount}>$25,000</Text>
            </View>
            <View style={styles.earningsItem}>
              <Text style={styles.earningsItemLabel}>Payment Overdue</Text>
              <Text style={styles.earningsItemAmount}>$25,000</Text>
            </View>
          </View>
        </View>

        {/* Income Trend Chart */}
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Income Trend</Text>
          <Text style={styles.chartSubtitle}>
            Your monthly income and growth for the last 6 months.
          </Text>
          
          <View style={styles.chartWrapper}>
            <LineChart
              data={chartData}
              width={width - 40}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </View>
        </View>

        {/* Your Invoices Section */}
        <TouchableOpacity 
          style={styles.invoicesHeader}
          onPress={() => navigation.navigate('InvoiceList')}
        >
          <Text style={styles.invoicesTitle}>Your Invoices</Text>
          <Ionicons name="chevron-down" size={20} color="#666" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f4ff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#f8f4ff',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    fontSize: 16,
    color: '#000',
    marginLeft: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  profileContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e0d4f7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#d0c4f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileText: {
    fontSize: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  createInvoiceContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#ff6b35',
  },
  createInvoiceButton: {
    alignItems: 'center',
    marginBottom: 15,
  },
  plusIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  createInvoiceTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8641f4',
    marginBottom: 5,
  },
  createInvoiceSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  uploadText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  timePeriodContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 5,
  },
  dateRange: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  periodButtons: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  periodWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  periodButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  selectedPeriodButton: {
    backgroundColor: '#8641f4',
  },
  periodButtonText: {
    fontSize: 14,
    color: '#666',
  },
  selectedPeriodButtonText: {
    color: '#fff',
  },
  crownIcon: {
    marginLeft: 5,
  },
  crownOutsideIcon: {
    marginLeft: 6,
  },
  customButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  customButtonText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  earningsContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  totalEarnings: {
    marginBottom: 20,
  },
  earningsLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  earningsAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#8641f4',
  },
  earningsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  earningsItem: {
    flex: 1,
  },
  earningsItemLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  earningsItemAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8641f4',
  },
  chartContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 5,
  },
  chartSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  chartWrapper: {
    alignItems: 'center',
  },
  chart: {
    borderRadius: 16,
  },
  invoicesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    marginBottom: 20,
  },
  invoicesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
});

export default DashboardScreen;
