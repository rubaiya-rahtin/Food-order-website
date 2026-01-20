// Email service (ready for implementation with nodemailer or SendGrid)

export const emailTemplates = {
  // Order confirmation email
  orderConfirmation: (order, user) => ({
    subject: `Order Confirmation #${order._id}`,
    html: `
      <h2>Order Confirmation</h2>
      <p>Hi ${user.name},</p>
      <p>Your order has been confirmed!</p>
      <h3>Order Details:</h3>
      <ul>
        <li><strong>Order ID:</strong> ${order._id}</li>
        <li><strong>Total Amount:</strong> $${order.finalAmount}</li>
        <li><strong>Delivery Address:</strong> ${order.shippingAddress.street}, ${order.shippingAddress.city}</li>
        <li><strong>Estimated Delivery:</strong> ${order.estimatedDeliveryTime} minutes</li>
      </ul>
      <h3>Items:</h3>
      <ul>
        ${order.items.map(item => `
          <li>${item.name} x${item.quantity} - $${item.price * item.quantity}</li>
        `).join('')}
      </ul>
      <p>Thank you for your order!</p>
    `
  }),

  // Order status update email
  orderStatusUpdate: (order, user, status) => ({
    subject: `Order #${order._id} - ${status}`,
    html: `
      <h2>Order Status Update</h2>
      <p>Hi ${user.name},</p>
      <p>Your order status has been updated to: <strong>${status.toUpperCase()}</strong></p>
      <p>Order ID: ${order._id}</p>
      ${status === 'out-for-delivery' ? `<p>Your order is on the way! 🚚</p>` : ''}
      ${status === 'delivered' ? `<p>Your order has been delivered! 🎉</p>` : ''}
    `
  }),

  // Welcome email
  welcome: (user) => ({
    subject: 'Welcome to FoodHub!',
    html: `
      <h2>Welcome to FoodHub!</h2>
      <p>Hi ${user.name},</p>
      <p>Thank you for joining FoodHub. You can now order delicious food from your favorite restaurants.</p>
      <p><a href="http://localhost:5173/menu">Start Ordering</a></p>
    `
  }),

  // Password reset email
  passwordReset: (resetToken) => ({
    subject: 'Password Reset Request',
    html: `
      <h2>Password Reset</h2>
      <p>You requested a password reset. Click the link below to reset your password:</p>
      <p><a href="http://localhost:5173/reset-password?token=${resetToken}">Reset Password</a></p>
      <p>This link expires in 24 hours.</p>
    `
  }),

  // Review reminder email
  reviewReminder: (user, order) => ({
    subject: 'Share Your Feedback!',
    html: `
      <h2>How was your order?</h2>
      <p>Hi ${user.name},</p>
      <p>We'd love to hear about your recent order! Please share your feedback:</p>
      <p><a href="http://localhost:5173/orders/${order._id}">Leave a Review</a></p>
    `
  }),

  // Promotional email
  promotion: (user, promoCode, discount) => ({
    subject: `Special Offer: ${discount}% Off!`,
    html: `
      <h2>Exclusive Offer for You!</h2>
      <p>Hi ${user.name},</p>
      <p>Use code <strong>${promoCode}</strong> to get <strong>${discount}% off</strong> on your next order!</p>
      <p><a href="http://localhost:5173/menu">Order Now</a></p>
    `
  })
};

// Notification service (can be extended for SMS, push notifications)
export const notificationService = {
  // Send order confirmation
  sendOrderConfirmation: async (order, user) => {
    try {
      // Implement with nodemailer or SendGrid
      console.log('[NOTIFICATION] Order confirmation sent to:', user.email);
      return true;
    } catch (error) {
      console.error('Error sending order confirmation:', error);
      return false;
    }
  },

  // Send order status update
  sendOrderStatusUpdate: async (order, user, status) => {
    try {
      console.log('[NOTIFICATION] Order status update sent to:', user.email);
      return true;
    } catch (error) {
      console.error('Error sending status update:', error);
      return false;
    }
  },

  // Send welcome email
  sendWelcomeEmail: async (user) => {
    try {
      console.log('[NOTIFICATION] Welcome email sent to:', user.email);
      return true;
    } catch (error) {
      console.error('Error sending welcome email:', error);
      return false;
    }
  },

  // Send promotional email
  sendPromotion: async (users, promoCode, discount) => {
    try {
      console.log(`[NOTIFICATION] Promotion sent to ${users.length} users`);
      return true;
    } catch (error) {
      console.error('Error sending promotion:', error);
      return false;
    }
  },

  // Send SMS notification (placeholder)
  sendSMS: async (phoneNumber, message) => {
    try {
      console.log('[SMS] Message sent to:', phoneNumber);
      return true;
    } catch (error) {
      console.error('Error sending SMS:', error);
      return false;
    }
  },

  // Send push notification (placeholder)
  sendPushNotification: async (userId, title, message) => {
    try {
      console.log('[PUSH] Notification sent to:', userId);
      return true;
    } catch (error) {
      console.error('Error sending push notification:', error);
      return false;
    }
  }
};

// Helper to schedule notifications
export const scheduleNotification = (delay, callback) => {
  setTimeout(callback, delay);
};

// Helper to send batch notifications
export const sendBatchNotifications = async (users, notificationFn) => {
  const results = [];
  for (const user of users) {
    const result = await notificationFn(user);
    results.push(result);
  }
  return results;
};
