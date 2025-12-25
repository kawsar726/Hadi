/**
 * ফাংশন: হোমপেজে নিয়ে যাওয়া
 * যখন ইউজার বাটনে ক্লিক করবে, তখন অ্যালার্ট বক্সটি ধীরে ধীরে ভ্যানিশ হবে
 * এবং ইউজারকে মূল হোমপেজে নিয়ে যাবে।
 */
function goToHome() {
    const overlay = document.getElementById('entrance-overlay');
    
    // এক্সিট এনিমেশন
    overlay.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    overlay.style.opacity = "0";
    overlay.style.transform = "scale(1.1)";

    // ১ সেকেন্ড পর হোমপেজ কন্টেন্ট লোড হবে (অথবা রিডাইরেক্ট হবে)
    setTimeout(() => {
        // যেহেতু বর্তমানে আমরা একটি পেজেই আছি, আপাতত এটি কনসোলে দেখাবে
        // পরবর্তী ধাপে আমরা এখানে হোমপেজের কন্টেন্ট লোড করাব।
        console.log("হোমপেজে রিডাইরেক্ট হচ্ছে...");
        
        // এখানে আপনি পরবর্তী পেজের লিঙ্ক দিতে পারেন:
        // window.location.href = "home.html"; 
    }, 800);
}
