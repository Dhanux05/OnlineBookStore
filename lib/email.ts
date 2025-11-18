import nodemailer from 'nodemailer';

const emailUser = process.env.EMAIL_USER;
const emailPass = process.env.EMAIL_PASS;

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: emailUser,
    pass: emailPass,
  },
});

export async function sendOrderConfirmationEmail(
  to: string,
  orderId: string,
  orderItems: any[],
  totalPrice: number
) {
  const mailOptions = {
    from: emailUser,
    to,
    subject: `Order Confirmation - Order #${orderId}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0ea5e9;">Thank you for your order!</h2>
        <p>Your order has been confirmed and will be processed shortly.</p>
        <h3>Order Details:</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background-color: #f3f4f6;">
              <th style="padding: 10px; text-align: left; border: 1px solid #ddd;">Book</th>
              <th style="padding: 10px; text-align: left; border: 1px solid #ddd;">Quantity</th>
              <th style="padding: 10px; text-align: right; border: 1px solid #ddd;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${orderItems
              .map(
                (item) => `
              <tr>
                <td style="padding: 10px; border: 1px solid #ddd;">${item.title}</td>
                <td style="padding: 10px; border: 1px solid #ddd;">${item.quantity}</td>
                <td style="padding: 10px; text-align: right; border: 1px solid #ddd;">$${(
                  item.price * item.quantity
                ).toFixed(2)}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="2" style="padding: 10px; text-align: right; font-weight: bold; border: 1px solid #ddd;">Total:</td>
              <td style="padding: 10px; text-align: right; font-weight: bold; border: 1px solid #ddd;">$${totalPrice.toFixed(
                2
              )}</td>
            </tr>
          </tfoot>
        </table>
        <p style="margin-top: 20px;">We'll send you another email when your order ships.</p>
        <p>Thank you for shopping with us!</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}



