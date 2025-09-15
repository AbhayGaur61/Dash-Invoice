import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const InvoiceListScreen = ({ navigation }) => {
  const invoices = [
    {
      id: 1,
      clientName: 'Client Name',
      amount: '$1,25,000',
      dueDate: '2024-06-15',
      status: 'update',
    },
    {
      id: 2,
      clientName: 'Client Name',
      amount: '$1,25,000',
      dueDate: '2024-06-15',
      status: 'unpaid',
    },
    {
      id: 3,
      clientName: 'Income Trend',
      amount: '$1,25,000',
      dueDate: '2024-06-15',
      status: 'disputed',
    },
    {
      id: 4,
      clientName: 'Income Trend',
      amount: '$1,25,000',
      dueDate: '2024-06-15',
      status: 'paid',
    },
    {
      id: 5,
      clientName: 'Income Trend',
      amount: '$1,25,000',
      dueDate: '2024-06-15',
      status: 'paid',
    },
    {
      id: 6,
      clientName: 'Income Trend',
      amount: '$1,25,000',
      dueDate: '2024-06-15',
      status: 'partially_paid',
    },
    {
      id: 7,
      clientName: 'Income Trend',
      amount: '$1,25,000',
      dueDate: '2024-06-15',
      status: 'paid',
    },
    {
      id: 8,
      clientName: 'Income Trend',
      amount: '$1,25,000',
      dueDate: '2024-06-15',
      status: 'overdue',
      hasNotification: true,
    },
    {
      id: 9,
      clientName: 'Income Trend',
      amount: '$1,25,000',
      dueDate: '2024-06-15',
      status: 'awaited',
      hasNotification: true,
    },
    {
      id: 10,
      clientName: 'Income Trend',
      amount: '$1,25,000',
      dueDate: '2024-06-15',
      status: 'draft',
      hasEdit: true,
    },
    {
      id: 11,
      clientName: 'Income Trend',
      amount: '$1,25,000',
      dueDate: '2024-06-15',
      status: 'paid',
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'update':
        return { backgroundColor: '#8641f4', color: '#fff' };
      case 'unpaid':
        return { backgroundColor: '#f0f0f0', color: '#666' };
      case 'disputed':
        return { backgroundColor: '#ff6b6b', color: '#fff' };
      case 'paid':
        return { backgroundColor: '#4ecdc4', color: '#fff' };
      case 'partially_paid':
        return { backgroundColor: '#ffd93d', color: '#333' };
      case 'overdue':
        return { backgroundColor: '#ff6b6b', color: '#fff' };
      case 'awaited':
        return { backgroundColor: '#ffd93d', color: '#333' };
      case 'draft':
        return { backgroundColor: '#f0f0f0', color: '#666' };
      default:
        return { backgroundColor: '#f0f0f0', color: '#666' };
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'update':
        return 'Update Status';
      case 'unpaid':
        return 'Unpaid';
      case 'disputed':
        return 'Disputed';
      case 'paid':
        return 'Paid';
      case 'partially_paid':
        return 'Partially Paid';
      case 'overdue':
        return 'Overdue';
      case 'awaited':
        return 'Awaited';
      case 'draft':
        return 'Draft';
      default:
        return 'Unknown';
    }
  };

  const renderInvoiceItem = (invoice) => (
    <View key={invoice.id} style={styles.invoiceItem}>
      <View style={styles.invoiceContent}>
        <View style={styles.invoiceLeft}>
          <Text style={styles.clientName}>{invoice.clientName}</Text>
          <Text style={styles.invoiceDetails}>
            {invoice.amount}, Due: {invoice.dueDate}
          </Text>
        </View>
        
        <View style={styles.invoiceRight}>
          <TouchableOpacity
            style={[styles.statusBadge, getStatusStyle(invoice.status)]}
          >
            <Text style={[styles.statusText, { color: getStatusStyle(invoice.status).color }]}>
              {getStatusText(invoice.status)}
            </Text>
            {invoice.status === 'update' && (
              <Ionicons name="chevron-down" size={16} color="#fff" style={styles.dropdownIcon} />
            )}
          </TouchableOpacity>
          
          {invoice.hasNotification && (
            <View style={styles.notificationIcon}>
              <Ionicons name="notifications" size={20} color="#ff6b6b" />
            </View>
          )}
          
          {invoice.hasEdit && (
            <TouchableOpacity style={styles.editIcon}>
              <Ionicons name="pencil" size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Invoices</Text>
        <TouchableOpacity style={styles.dropdownButton}>
          <Ionicons name="chevron-down" size={20} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {invoices.map(renderInvoiceItem)}
        
        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerBrand}>Spark</Text>
          <Text style={styles.footerTagline}>sparking the creator economy</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  dropdownButton: {
    padding: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  invoiceItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  invoiceContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  invoiceLeft: {
    flex: 1,
  },
  clientName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  invoiceDetails: {
    fontSize: 14,
    color: '#666',
  },
  invoiceRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  dropdownIcon: {
    marginLeft: 4,
  },
  notificationIcon: {
    marginRight: 8,
  },
  editIcon: {
    padding: 4,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  footerBrand: {
    fontSize: 16,
    fontWeight: '700',
    color: '#8641f4',
    marginBottom: 4,
  },
  footerTagline: {
    fontSize: 12,
    color: '#666',
  },
});

export default InvoiceListScreen;
