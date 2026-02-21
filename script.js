function toggleMenu(){
document.getElementById("navLinks").classList.toggle("active");
}

function scrollToRegister(){
document.getElementById("register").scrollIntoView({behavior:"smooth"});
}

/* Scroll Animation */
const faders=document.querySelectorAll(".fade");
const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});
},{threshold:0.2});

faders.forEach(el=>observer.observe(el));

/* EmailJS Setup */
(function(){
emailjs.init("vtpLnaVI8354MI5we");
})();

document.getElementById("registrationForm").addEventListener("submit",function(e){
e.preventDefault();

let templateParams={
name:document.getElementById("name").value,
mobile:document.getElementById("mobile").value,
city:document.getElementById("city").value,
neet:document.getElementById("neet").value,
college:document.getElementById("college").value,
loan:document.getElementById("loan").value,
time:new Date().toLocaleString()
};

emailjs.send("service_t9l8v07","template_lr0h5o7",templateParams)
.then(function(){
document.getElementById("successMsg").innerText="Registration Successful! We will contact you soon.";
document.getElementById("registrationForm").reset();
},function(){
alert("Email sending failed. Check EmailJS setup.");
});
});

