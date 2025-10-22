body {
  background-color: #0b0b23;
  color: #fff;
  font-family: 'Poppins', sans-serif;
}

.footer-section {
  background: linear-gradient(180deg, #0b0b23 0%, #000000 100%);
  position: relative;
  z-index: 2;
}

.footer-section h5 {
  font-weight: 600;
  margin-bottom: 20px;
  color: #fff;
}

.footer-section p, .footer-section a {
  color: #bbb;
  font-size: 15px;
  text-decoration: none;
  line-height: 1.7;
}

.footer-section a:hover {
  color: #ff7a00;
}

.social-icons a {
  color: #fff;
  font-size: 18px;
  margin-right: 15px;
  transition: 0.3s;
}
.social-icons a:hover {
  color: #ff7a00;
}

.support-btn {
  background: #fff;
  color: #000;
  border: none;
  border-radius: 8px;
  padding: 8px 20px;
  font-weight: 600;
  transition: 0.3s;
}
.support-btn:hover {
  background: #ff7a00;
  color: #fff;
  box-shadow: 0 0 10px #ff7a00;
}

.associated img {
  opacity: 0.9;
}

.footer-bottom {
  border-top: 1px solid #333;
  padding-top: 20px;
  color: #aaa;
}

/* Sunrise Hills Background */
.sunrise-bg {
  position: relative;
  width: 100%;
  height: 240px;
  background: linear-gradient(to top, #000014, #0b0b23);
  overflow: hidden;
  z-index: 1;
}

.sun {
  position: absolute;
  bottom: -50px;
  left: 50%;
  transform: translateX(-50%);
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, #ffdf6c 0%, #ffb100 70%, transparent 75%);
  border-radius: 50%;
  animation: rise 6s infinite alternate ease-in-out;
}

@keyframes rise {
  0% { bottom: -100px; opacity: 0.4; }
  100% { bottom: 80px; opacity: 1; }
}

.hill {
  position: absolute;
  bottom: 0;
  border-radius: 50%;
}
.hill1 { width: 600px; height: 200px; background: #0a0a20; left: -150px; }
.hill2 { width: 700px; height: 220px; background: #111132; left: 250px; }
.hill3 { width: 800px; height: 260px; background: #18183d; left: 600px; }

/* Subscribe Floating Button */
.subscribe-btn {
  position: fixed;
  right: 0;
  top: 40%;
  background: #fff;
  color: #ff7a00;
  padding: 12px 8px;
  border-radius: 12px 0 0 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 0 10px rgba(0,0,0,0.3);
  z-index: 999;
}
.subscribe-btn i {
  font-size: 22px;
  margin-bottom: 5px;
}
.subscribe-btn span {
  transform: rotate(-90deg);
  font-size: 14px;
  letter-spacing: 0.5px;
}
.subscribe-btn:hover {
  background: #ff7a00;
  color: #fff;
}

/* Scroll Top Button */
#scrollTopBtn {
  position: fixed;
  bottom: 25px;
  right: 25px;
  background-color: #ff7a00;
  color: #fff;
  border: none;
  border-radius: 50%;
  width: 45px;
  height: 45px;
  font-size: 20px;
  display: none;
  cursor: pointer;
  transition: 0.3s;
  box-shadow: 0 0 10px rgba(255,122,0,0.5);
  z-index: 1000;
}
#scrollTopBtn:hover {
  background-color: #fff;
  color: #ff7a00;
}

// Scroll to top button
const scrollBtn = document.getElementById("scrollTopBtn");

window.onscroll = function() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
};

scrollBtn.onclick = function() {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Subscribe Button Click
document.querySelector(".subscribe-btn").addEventListener("click", () => {
  alert("Subscribe button clicked! You can link this to your newsletter form.");
});
