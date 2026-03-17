const otpTemplate = (otp) => {
return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>OTP Verification</title>

<style>

body{
margin:0;
padding:0;
background:#f4f7fb;
font-family:Arial, Helvetica, sans-serif;
}

.wrapper{
width:100%;
background:#f4f7fb;
padding:30px 10px;
}

.container{
max-width:600px;
margin:auto;
background:#ffffff;
border-radius:10px;
overflow:hidden;
box-shadow:0 10px 25px rgba(0,0,0,0.08);
}

.header{
background:linear-gradient(135deg,#4f46e5,#2563eb);
padding:30px;
text-align:center;
color:white;
}

.logo {
  width: 150px;
  height: 150px;              /* Circle banane ke liye equal height */
  border-radius: 50%;         /* Perfect circle */
  object-fit: cover;          /* Image stretch na ho */
  margin-bottom: 10px;

  /* Modern styling */
  padding: 5px;
  background: linear-gradient(135deg, #4f46e5, #06b6d4); /* Gradient border effect */
  
  /* Inner white layer effect */
  box-shadow: 
    0 0 0 4px white, 
    0 8px 20px rgba(0, 0, 0, 0.2);

  transition: all 0.3s ease;
}

/* Hover effect */
.logo:hover {
  transform: scale(1.05) rotate(2deg);
  box-shadow: 
    0 0 0 4px white, 
    0 12px 25px rgba(0, 0, 0, 0.3);
}

.title{
font-size:22px;
font-weight:bold;
}

.content{
padding:30px;
color:#444;
text-align:center;
}

.content p{
font-size:16px;
line-height:1.6;
margin-bottom:18px;
}

.otp-box{
display:inline-block;
background:#f1f5f9;
padding:15px 30px;
font-size:28px;
letter-spacing:6px;
font-weight:bold;
color:#2563eb;
border-radius:8px;
margin:15px 0;
}

.expire{
font-size:14px;
color:#888;
}

.footer{
background:#fafafa;
padding:20px;
text-align:center;
font-size:13px;
color:#888;
}

.footer a{
color:#2563eb;
text-decoration:none;
}

@media only screen and (max-width:600px){

.container{
width:100% !important;
}

.content{
padding:20px;
}

.otp-box{
font-size:24px;
padding:12px 20px;
}

}

</style>

</head>

<body>

<div class="wrapper">

<div class="container">

<div class="header">

<img class="logo" src="https://res.cloudinary.com/djc2at2ja/image/upload/v1773762710/nosdlthvpcsjsfc2ew73.png" alt="StudyPath Logo">

<div class="title">Verify Your Email</div>

</div>

<div class="content">

<p>Hello 👋</p>

<p>Thank you for signing up with <b>StudyPath</b>.</p>

<p>Please use the OTP below to verify your email address.</p>

<div class="otp-box">${otp}</div>

<p class="expire">This OTP is valid for <b>5 minutes</b>.</p>

<p>If you didn't request this email, you can safely ignore it.</p>

</div>

<div class="footer">

<p>Need help? Contact us at</p>

<p><a href="mailto:info@studypath.com">info@studypath.com</a></p>

<p>© ${new Date().getFullYear()} StudyPath. All rights reserved.</p>

</div>

</div>

</div>

</body>

</html>`;
};

module.exports = otpTemplate;