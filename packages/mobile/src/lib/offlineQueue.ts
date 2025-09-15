import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { authService } from './auth';

const QUEUE_STORAGE_KEY = 'offline_queue';
const MAX_RETRY_ATTEMPTS = 3;
const RETRY_DELAY_MS = 2000; // 2 seconds

interface QueuedRequest {
  id: string;
  type: 'collection_request' | 'redemption' | 'update_profile';
  data: any;
  timestamp: number;
  retryCount: number;
  lastAttempt?: number;
}

class OfflineQueue {
  private queue: QueuedRequest[] = [];
  private isProcessing = false;
  private isOnline = true;

  constructor() {
    this.loadQueue();
    this.setupNetworkListener();
  }

  private async loadQueue(): Promise<void> {
    try {
      const stored = await AsyncStorage.getItem(QUEUE_STORAGE_KEY);
      if (stored) {
        this.queue = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading offline queue:', error);
    }
  }

  private async saveQueue(): Promise<void> {
    try {
      await AsyncStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(this.queue));
    } catch (error) {
      console.error('Error saving offline queue:', error);
    }
  }

  private setupNetworkListener(): void {
    NetInfo.addEventListener(state => {
      const wasOffline = !this.isOnline;
      this.isOnline = state.isConnected ?? false;

      if (wasOffline && this.isOnline) {
        // Just came back online, process queue
        this.processQueue();
      }
    });
  }

  async addToQueue(type: QueuedRequest['type'], data: any): Promise<void> {
    const request: QueuedRequest = {
      id: `${type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type,
      data,
      timestamp: Date.now(),
      retryCount: 0,
    };

    this.queue.push(request);
    await this.saveQueue();

    // If online, try to process immediately
    if (this.isOnline) {
      this.processQueue();
    }
  }

  private async processQueue(): Promise<void> {
    if (this.isProcessing || !this.isOnline || !authService.isAuthenticated()) {
      return;
    }

    this.isProcessing = true;

    try {
      const pendingRequests = this.queue.filter(req =>
        req.retryCount < MAX_RETRY_ATTEMPTS &&
        (!req.lastAttempt || Date.now() - req.lastAttempt > RETRY_DELAY_MS)
      );

      for (const request of pendingRequests) {
        try {
          await this.processRequest(request);
          // Remove successful request
          this.queue = this.queue.filter(r => r.id !== request.id);
        } catch (error) {
          console.error(`Failed to process request ${request.id}:`, error);
          request.retryCount++;
          request.lastAttempt = Date.now();

          // If max retries reached, mark for manual handling
          if (request.retryCount >= MAX_RETRY_ATTEMPTS) {
            console.warn(`Request ${request.id} failed permanently after ${MAX_RETRY_ATTEMPTS} attempts`);
          }
        }
      }

      await this.saveQueue();
    } finally {
      this.isProcessing = false;
    }
  }

  private async processRequest(request: QueuedRequest): Promise<void> {
    switch (request.type) {
      case 'collection_request':
        await this.processCollectionRequest(request.data);
        break;
      case 'redemption':
        await this.processRedemption(request.data);
        break;
      case 'update_profile':
        await this.processProfileUpdate(request.data);
        break;
      default:
        throw new Error(`Unknown request type: ${request.type}`);
    }
  }

  private async processCollectionRequest(data: any): Promise<void> {
    // This would call the API to create a collection request
    // For now, we'll simulate the API call
    console.log('Processing collection request:', data);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In real implementation:
    // await api.post('/requests', data);
  }

  private async processRedemption(data: any): Promise<void> {
    console.log('Processing redemption:', data);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In real implementation:
    // await authService.redeemPoints(data.partnerId, data.points);
  }

  private async processProfileUpdate(data: any): Promise<void> {
    console.log('Processing profile update:', data);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In real implementation:
    // await api.put('/user', data);
  }

  getQueueStatus(): { pending: number; failed: number; total: number } {
    const pending = this.queue.filter(r => r.retryCount < MAX_RETRY_ATTEMPTS).length;
    const failed = this.queue.filter(r => r.retryCount >= MAX_RETRY_ATTEMPTS).length;
    const total = this.queue.length;

    return { pending, failed, total };
  }

  async clearFailedRequests(): Promise<void> {
    this.queue = this.queue.filter(r => r.retryCount < MAX_RETRY_ATTEMPTS);
    await this.saveQueue();
  }

  async retryFailedRequests(): Promise<void> {
    // Reset retry count for failed requests
    this.queue.forEach(request => {
      if (request.retryCount >= MAX_RETRY_ATTEMPTS) {
        request.retryCount = 0;
        request.lastAttempt = undefined;
      }
    });
    await this.saveQueue();
    this.processQueue();
  }

  isOnline(): boolean {
    return this.isOnline;
  }
}

export const offlineQueue = new OfflineQueue();
export type { QueuedRequest };