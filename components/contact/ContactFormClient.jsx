// components/contact/ContactFormClient.jsx
"use client";
import { useState, useEffect } from "react";
import { Send, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import axiosInstance from "@/services/api";

// Define services array
const services = [
  "MIDC NOC / Approvals",
  "MSME Udyam Registration",
  "Term Loans",
  "DPR / CMA Report",
  "Project Finance Setup",
  "MIDC Transfer Process",
  "Bank Auction / SARFAESI",
  "Subsidy Compliance",
  "Other",
];

// Define locations
const locations = [
  "Mumbai",
  "Pune",
  "Nagpur",
  "Nashik",
];

export default function ContactFormClient() {
  // Use a single state to track if component is mounted
  const [mounted, setMounted] = useState(false);
  
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    preferred_location: "", // Start with empty string
    message: "",
  });
  
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  // After mounting, we can set the default location
  useEffect(() => {
    setMounted(true);
    setForm(prev => ({
      ...prev,
      preferred_location: "Mumbai"
    }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
    if (serverError) setServerError("");
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.name.trim()) newErrors.name = "Full name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[0-9+\-\s]{10,15}$/.test(form.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }
    
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!form.service) newErrors.service = "Please select a service";
    if (mounted && !form.preferred_location) newErrors.preferred_location = "Please select a location";
    if (!form.message.trim()) newErrors.message = "Message is required";
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setStatus("loading");
    setErrors({});
    setServerError("");

    try {
      // Map frontend field names to backend field names
      const payload = {
        full_name: form.name,
        email: form.email,
        phone: form.phone,
        preferred_location: form.preferred_location,
        subject: form.service,
        message: form.message,
      };
      
      console.log("Sending to:", 'https://server.bhumiindustrial.com/api/enquiries');
      console.log("Payload:", payload);
      
      const response = await axiosInstance.post('/enquiries', payload);
      
      if (response.data.success) {
        setStatus("success");
      } else {
        setServerError(response.data.message || "Failed to submit enquiry");
        setStatus("error");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
      
      if (error.response?.status === 422) {
        const backendErrors = error.response.data.errors;
        const formattedErrors = {};
        
        Object.keys(backendErrors).forEach(key => {
          if (key === 'full_name') formattedErrors.name = backendErrors[key][0];
          else if (key === 'subject') formattedErrors.service = backendErrors[key][0];
          else formattedErrors[key] = backendErrors[key][0];
        });
        
        setErrors(formattedErrors);
        setServerError("Please check the form for errors");
      } else if (error.code === 'ERR_NETWORK') {
        setServerError(`Cannot connect to server. Please verify:
1. The server is running at https://server.bhumiindustrial.com
2. CORS is properly configured
3. You have internet connection`);
      } else if (!error.response) {
        setServerError("Network error. Unable to connect to the server.");
      } else {
        setServerError(error.response?.data?.message || "An unexpected error occurred.");
      }
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-[#f0fdf4] rounded-2xl border border-green-200 text-center">
        <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
        <p className="text-gray-600 mb-6">
          Thank you for reaching out. Milind Rajhans will call you back within 2 business hours.
        </p>
        <button
          onClick={() => {
            setStatus("idle");
            setForm({
              name: "",
              phone: "",
              email: "",
              service: "",
              preferred_location: "Mumbai",
              message: "",
            });
            setErrors({});
          }}
          className="px-6 py-3 bg-[#f97316] text-white rounded-xl font-bold hover:bg-[#ea580c] transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Error Alert */}
      {serverError && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700 whitespace-pre-line">{serverError}</p>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={`w-full px-4 py-3 border rounded-xl text-gray-900 text-sm focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/20 transition-all bg-gray-50 focus:bg-white ${
              errors.name ? 'border-red-500 bg-red-50' : 'border-gray-200'
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-500">{errors.name}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 XXXXX XXXXX"
            className={`w-full px-4 py-3 border rounded-xl text-gray-900 text-sm focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/20 transition-all bg-gray-50 focus:bg-white ${
              errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-200'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-semibold text-gray-700 mb-2"
        >
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="your@email.com"
          className={`w-full px-4 py-3 border rounded-xl text-gray-900 text-sm focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/20 transition-all bg-gray-50 focus:bg-white ${
            errors.email ? 'border-red-500 bg-red-50' : 'border-gray-200'
          }`}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-500">{errors.email}</p>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="service"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Service Required *
          </label>
          <select
            id="service"
            name="service"
            required
            value={form.service}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-xl text-gray-900 text-sm focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/20 transition-all bg-gray-50 focus:bg-white ${
              errors.service ? 'border-red-500 bg-red-50' : 'border-gray-200'
            }`}
          >
            <option value="">Select a service...</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1 text-xs text-red-500">{errors.service}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="preferred_location"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Preferred Location *
          </label>
          <select
            id="preferred_location"
            name="preferred_location"
            required
            value={form.preferred_location}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-xl text-gray-900 text-sm focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/20 transition-all bg-gray-50 focus:bg-white ${
              errors.preferred_location ? 'border-red-500 bg-red-50' : 'border-gray-200'
            }`}
          >
            <option value="">Select location...</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          {errors.preferred_location && mounted && (
            <p className="mt-1 text-xs text-red-500">{errors.preferred_location}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-gray-700 mb-2"
        >
          Your Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Describe your requirement briefly..."
          className={`w-full px-4 py-3 border rounded-xl text-gray-900 text-sm focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/20 transition-all bg-gray-50 focus:bg-white resize-none ${
            errors.message ? 'border-red-500 bg-red-50' : 'border-gray-200'
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-500">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#f97316] via-[#ea580c] to-[#fb923c] text-white rounded-xl font-bold text-base hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed transition-all"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" /> Send Message — Get Free Consultation
          </>
        )}
      </button>
      
      <p className="text-xs text-gray-500 text-center">
        🔒 Your information is secure. We'll only use it to contact you about your inquiry.
      </p>
    </form>
  );
}