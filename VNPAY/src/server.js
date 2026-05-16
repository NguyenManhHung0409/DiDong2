// const express = require('express')
// const app = express()
// const port = 3000
// const cors = require('cors')

// // Middleware quan trọng
// app.use(cors()) // Cho phép React Native kết nối
// app.use(express.json()) // Parse JSON body

// const {VNPay, ignoreLogger,ProductCode,VnpLocale,dateFormat} = require('vnpay');

// app.post('/api/create-qr', async (req, res) => {
//     const vnpay = new VNPay({
//         tmnCode: 'Y35GSQSU',
//         secureSecret:'YJQ3K0ZC2FAYNUGEKDWEKX4QDS9QPO9E',
//         vnpayHost:'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html',
//         testMode: true,
//         hashAlgorithm:'SHA512',
//         loggerFn: ignoreLogger,
//     })
//     const tomorrow = new Date();
//     tomorrow.setDate(tomorrow.getDate() + 1);

//     const vnpayResponse = await vnpay.buildPaymentUrl(
//       {
//         vnp_Amount:9900,
//         vnp_IpAddr:'127.0.0.1',
//         vnp_TxnRef: '1234566899',
//         vnp_OrderInfo: '123456',
//         vnp_OrderType:ProductCode.Other,
//         vnp_ReturnUrl: 'http://localhost:3000/api/check-payment-vnpay',
//         vnp_Locale:VnpLocale.VN,
//         vnp_CreateDate: dateFormat(new Date()),
//         vnp_ExpireDate: dateFormat(tomorrow),
// });
// return res.status(201).json(vnpayResponse);
// })
// app.get('/api/check-payment-vnpay', (req, res) => {
//   console.log(req.query);
// })
// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })

const express = require('express')
const app = express()
const port = 3000
const cors = require('cors')

app.use(cors())
app.use(express.json())

const {VNPay, ignoreLogger, ProductCode, VnpLocale, dateFormat} = require('vnpay');

app.post('/api/create-qr', async (req, res) => {
    try {
        const { amount, orderInfo } = req.body;
        
        console.log('Received amount:', amount, 'Type:', typeof amount);

        const vnpay = new VNPay({
            tmnCode: 'Y35GSQSU',
            secureSecret: 'YJQ3K0ZC2FAYNUGEKDWEKX4QDS9QPO9E',
            vnpayHost: 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html',
            testMode: true,
            hashAlgorithm: 'SHA512',
            loggerFn: ignoreLogger,
        });

        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);

        // QUAN TRỌNG: Sửa hệ số nhân cho đúng
        // VNPay yêu cầu: 1000 = 10₫, 10000 = 100₫, 100000 = 1,000₫
        const vnp_Amount = Math.round(amount); // Không nhân với 100 nữa

        console.log('Sending to VNPay:', vnp_Amount);

        const vnpayResponse = await vnpay.buildPaymentUrl({
            vnp_Amount: vnp_Amount, // Số tiền đúng định dạng
            vnp_IpAddr: req.ip || '127.0.0.1',
            vnp_TxnRef: Date.now().toString(),
            vnp_OrderInfo: orderInfo,
            vnp_OrderType: ProductCode.Other,
            vnp_ReturnUrl: 'http://10.18.4.85:3000/api/check-payment-vnpay',
            vnp_Locale: VnpLocale.VN,
            vnp_CreateDate: dateFormat(new Date()),
            vnp_ExpireDate: dateFormat(tomorrow),
        });

        res.json({ paymentUrl: vnpayResponse });
    } catch (error) {
        console.error('Error creating payment:', error);
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/check-payment-vnpay', async (req, res) => {
    try {
        console.log('VNPay callback received:', req.query);

        const vnpay = new VNPay({
            tmnCode: 'Y35GSQSU',
            secureSecret: 'YJQ3K0ZC2FAYNUGEKDWEKX4QDS9QPO9E',
            testMode: true,
            hashAlgorithm: 'SHA512',
        });

        // Kiểm tra tính hợp lệ của chữ ký
        const isValid = vnpay.verifyReturn(req.query);
        
        console.log('Payment verification result:', isValid);

        if (isValid) {
            // Trả về trang HTML redirect
            const params = new URLSearchParams(req.query);
            res.send(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Thanh toán thành công</title>
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <script>
                        // Chuyển đổi số tiền từ VNPay format (1000 = 10₫) sang normal format
                        const amountParam = new URLSearchParams(window.location.search).get('vnp_Amount');
                        if (amountParam) {
                            const normalAmount = parseInt(amountParam) / 100; // Chia cho 100 để có số tiền thực
                            const newParams = new URLSearchParams(window.location.search);
                            newParams.set('vnp_Amount', normalAmount.toString());
                            window.location.href = 'myapp://payment-success?' + newParams.toString();
                        } else {
                            window.location.href = 'myapp://payment-success?${params.toString()}';
                        }
                    </script>
                </head>
                <body>
                    <div style="text-align: center; padding: 50px; font-family: Arial;">
                        <p>Đang chuyển hướng về ứng dụng...</p>
                    </div>
                </body>
                </html>
            `);
        } else {
            const params = new URLSearchParams(req.query);
            res.send(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Thanh toán thất bại</title>
                    <script>
                        window.location.href = 'myapp://payment-failure?${params.toString()}';
                    </script>
                </head>
                <body>
                    <div style="text-align: center; padding: 50px;">
                        <p>Đang chuyển hướng...</p>
                    </div>
                </body>
                </html>
            `);
        }
    } catch (error) {
        console.error('Error verifying payment:', error);
        res.send(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Lỗi</title>
                <script>
                    window.location.href = 'myapp://payment-error';
                </script>
            </head>
            <body>
                <div style="text-align: center; padding: 50px;">
                    <h2>Lỗi xử lý thanh toán</h2>
                </div>
            </body>
            </html>
        `);
    }
});

app.listen(port, () => {
  console.log(`VNPay API listening on port ${port}`)
});