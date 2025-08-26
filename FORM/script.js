// Live year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Simple client-side validation + demo submit handler
    const form = document.getElementById('contactForm');
    const toast = document.getElementById('toast');

    function showToast(msg, ok=false){
      toast.textContent = msg;
      toast.classList.toggle('ok', ok);
      toast.style.display = 'block';
      clearTimeout(showToast.t);
      showToast.t = setTimeout(()=> toast.style.display = 'none', 3000);
    }

    function setError(name, msg){
      const el = document.querySelector(`[data-error-for="${name}"]`);
      if(el) el.textContent = msg || '';
    }

    form.addEventListener('submit', (e)=>{
      // Remove this block when you plug in a real ACTION_URL
      e.preventDefault();

      // Basic HTML constraint validation
      setError('name'); setError('email'); setError('topic'); setError('message');

      if(!form.checkValidity()){
        if(!form.name.checkValidity()) setError('name', 'Please enter your full name.');
        if(!form.email.checkValidity()) setError('email', 'Please enter a valid email.');
        if(!form.topic.checkValidity()) setError('topic', 'Please select a topic.');
        if(!form.message.checkValidity()) setError('message', 'Please write at least 10 characters.');
        showToast('Please fix the errors and try again.');
        return;
      }

      // Simulated success
      form.reset();
      showToast('Thanks! Your message has been sent.', true);
    });
