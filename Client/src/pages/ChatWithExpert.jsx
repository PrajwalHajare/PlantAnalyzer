import { GoogleGenerativeAI } from "@google/generative-ai";
import ImageIcon from '@mui/icons-material/Image';
import { Alert, Box, Button, CircularProgress, IconButton, Paper, TextField, Typography } from "@mui/material";
import { useEffect, useRef, useState } from "react";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_APP_GEMINI_API);

export default function ChatWithExpert() {
  const [input, setInput] = useState("");
  const [chatLog, setChatLog] = useState([]);
  const [chatSession, setChatSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const user = JSON.parse(localStorage.getItem("current-user")) || {};
  const userId = user?.farmer_id;

  useEffect(() => {
    if (!userId) {
      setError("Please log in to access the expert chat");
      setLoading(false);
      return;
    }

    const fetchHistory = async () => {
      try {
        const response = await fetch(`http://localhost:3000/history/${userId}`);
        if (!response.ok) throw new Error("Failed to fetch history");
        
        const data = await response.json();
        await initializeChat(Array.isArray(data) ? data : []);
        
      
        
      } catch (err) {
        console.error("History load error:", err);
        setError("Couldn't load history - starting fresh chat");
        await initializeChat([]);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [userId]);

  const generateDiseaseSummary = (historyItem) => {
    try {
      const treatments = typeof historyItem.treatments === 'string' 
        ? JSON.parse(historyItem.treatments)
        : historyItem.treatments || {};
      
      let treatmentText = "";
      if (treatments && typeof treatments === 'object') {
        treatmentText = Object.entries(treatments).map(([disease, remedies]) => (
          `<div style="margin-bottom: 8px;">
            <strong>${disease}:</strong>
            <ul style="margin-top: 4px; margin-bottom: 4px; padding-left: 20px;">
              ${remedies.map(r => `<li>${r}</li>`).join('')}
            </ul>
          </div>`
        )).join('');
      }

      return `
        <div style="border: 1px solid #e0e0e0; border-radius: 8px; padding: 12px; margin-bottom: 8px;">
          <strong>Crop:</strong> ${historyItem.crop_type || 'Unknown'}<br/>
          <strong>Region:</strong> ${historyItem.region || 'Unknown'}<br/>
          <strong>Symptoms:</strong> ${historyItem.symptoms || 'Not specified'}<br/>
          <strong>Detected Disease:</strong> ${historyItem.predicted_disease || 'Unknown'}<br/>
          <strong>Date:</strong> ${new Date(historyItem.detection_date).toLocaleDateString()}<br/>
          <strong>Recommended Treatments:</strong>
          ${treatmentText || 'None specified'}
        </div>
      `;
    } catch (err) {
      console.error("Error generating summary:", err);
      return "Could not load previous case details";
    }
  };

  const initializeChat = async (history) => {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const chat = model.startChat({ 
        history: [],
        generationConfig: {
          maxOutputTokens: 1000,
          temperature: 0.7,
        }
      });

      const historySummary = history.length > 0
        ? history.map((h, idx) => `
            Case ${idx + 1}:
            - Crop: ${h.crop_type || 'Unknown'}
            - Region: ${h.region || 'Unknown'}
            - Symptoms: ${h.symptoms || 'Not specified'}
            - Disease: ${h.predicted_disease || 'Unknown'}
            - Treatments: ${formatTreatments(h.treatments)}
            - Date: ${new Date(h.detection_date).toLocaleDateString()}
          `).join("\n\n")
        : "No previous disease history available";

      await chat.sendMessage(
        `Act as an expert agriculture consultant. The farmer's history:\n${historySummary}\n\n` +
        `Respond to their questions with:\n` +
        `1. Clear, structured answers\n` +
        `2. Important points marked with **asterisks**\n` +
        `3. Bullet points for recommendations\n` +
        `4. Specific treatment details when applicable\n` +
        `5. Reference previous cases when relevant`
      );

      setChatSession(chat);
      setChatLog(prev => [{
        type: "ai", 
        text: "Hello! I'm your agriculture expert. I can see your previous disease history above. How can I help you today?"
      }]);
    } catch (err) {
      console.error("Chat init error:", err);
      setError("Failed to initialize chat - please refresh");
    }
  };

  const formatTreatments = (treatments) => {
    if (!treatments) return 'None recommended';
    
    try {
      const parsed = typeof treatments === 'string' ? JSON.parse(treatments) : treatments;
      
      if (Array.isArray(parsed)) {
        return parsed.join(", ");
      } else if (typeof parsed === 'object') {
        return Object.entries(parsed).map(([disease, remedies]) => (
          `${disease}: ${Array.isArray(remedies) ? remedies.join(", ") : remedies}`
        )).join("; ");
      }
      return 'None specified';
    } catch (err) {
      console.error("Error parsing treatments:", err);
      return 'Various treatments recommended';
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setImagePreview(event.target.result);
      setImage(file);
    };
    reader.readAsDataURL(file);
  };

  const analyzeImageWithCloudVision = async () => {
    if (!image) return;

    setLoading(true);
    setChatLog(prev => [...prev, { type: "user", text: "Analyzing this plant image..." }]);

    try {
    
      const base64Image = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.readAsDataURL(image);
      });

     
      const visionResponse = await fetch(
        `https://vision.googleapis.com/v1/images:annotate?key=${CLOUD_VISION_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            requests: [{
              image: { content: base64Image },
              features: [
                { type: "LABEL_DETECTION", maxResults: 10 },
                { type: "IMAGE_PROPERTIES" }
              ]
            }]
          })
        }
      );

      const visionData = await visionResponse.json();
      const labels = visionData.responses[0]?.labelAnnotations?.map(label => label.description) || [];
      const colors = visionData.responses[0]?.imagePropertiesAnnotation?.dominantColors?.colors || [];

     
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const prompt = `
        Analyze these image detection results from a plant disease photo:
        - Detected Labels: ${labels.join(', ')}
        - Dominant Colors: ${colors.map(c => `${c.color.red},${c.color.green},${c.color.blue}`).join(' | ')}

        As an agriculture expert, provide:
        1. Potential disease identification
        2. Recommended actions
        3. Any visible symptoms
        4. Treatment options if identifiable

        Format with clear headings and bullet points.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = await response.text();

      setChatLog(prev => [
        ...prev, 
        { type: "ai", text: formatResponse(text) }
      ]);
      setImage(null);
      setImagePreview(null);
    } catch (err) {
      console.error("Image analysis error:", err);
      setChatLog(prev => [
        ...prev, 
        { type: "ai", text: "⚠️ Failed to analyze image. Please try again or describe the issue." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!chatSession || (!input.trim() && !image)) return;

    if (image) {
      await analyzeImageWithCloudVision();
      return;
    }

    const userMessage = input;
    setInput("");
    setChatLog(prev => [...prev, { type: "user", text: userMessage }]);
    
    try {
      setLoading(true);
      const result = await chatSession.sendMessage(userMessage);
      const response = await result.response;
      const reply = await response.text();
      
      setChatLog(prev => [...prev, { 
        type: "ai", 
        text: formatResponse(reply) 
      }]);
    } catch (err) {
      console.error("AI error:", err);
      setChatLog(prev => [...prev, { 
        type: "ai", 
        text: "⚠️ Sorry, I encountered an error. Please try again." 
      }]);
    } finally {
      setLoading(false);
    }
  };

  const formatResponse = (text) => {
   
    let formatted = text.replace(/\*\*(.*?)\*\*/g, '<span style="color: #d32f2f; font-weight: bold;">$1</span>');
    
   
    formatted = formatted.replace(/^\s*•\s+/gm, '<li>');
    formatted = formatted.replace(/(<li>.*?)(?=\n|$)/gm, '$1</li>');
    

    formatted = formatted.replace(/\n/g, '<br />');
    
    
    formatted = formatted.replace(/(\d+\s*mg|\d+\s*ml|\d+\s*%)/g, '<span style="color: #1976d2;">$1</span>');
    
    return formatted;
  };

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h5" gutterBottom sx={{ color: '#2e7d32', mb: 3 }}>
        🌱 Agriculture Expert Chat
      </Typography>

      {error && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Paper sx={{ 
        height: 400, 
        overflowY: 'auto', 
        p: 2, 
        mb: 2,
        bgcolor: 'background.paper',
        border: '1px solid #e0e0e0'
      }}>
        {chatLog.map((entry, idx) => (
          <Box key={idx} sx={{ mb: 2 }}>
            <Typography 
              variant="subtitle2" 
              sx={{ 
                fontWeight: 'bold',
                color: entry.type === "user" ? 'primary.main' : 'secondary.main'
              }}
            >
              {entry.type === "user" ? "You" : "Expert"}
            </Typography>
            {entry.type === "user" && imagePreview && idx === chatLog.length - 1 ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <img 
                  src={imagePreview} 
                  alt="Uploaded plant" 
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: 200, 
                    borderRadius: '8px',
                    border: '1px solid #ddd'
                  }} 
                />
                <Typography variant="body2" color="text.secondary">
                  Analyzing this image...
                </Typography>
              </Box>
            ) : (
              <Paper 
                elevation={2} 
                sx={{ 
                  p: 2,
                  bgcolor: entry.type === "user" ? 'primary.light' : 'background.default',
                  color: entry.type === "user" ? 'primary.contrastText' : 'text.primary',
                  borderRadius: entry.type === "user" ? '18px 18px 4px 18px' : '18px 18px 18px 4px'
                }}
              >
                <Typography 
                  component="div"
                  variant="body1" 
                  sx={{ whiteSpace: 'pre-wrap' }}
                  dangerouslySetInnerHTML={{ __html: entry.text }}
                />
              </Paper>
            )}
          </Box>
        ))}
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
            <CircularProgress size={24} />
          </Box>
        )}
      </Paper>

      <Box display="flex" gap={2} alignItems="center">
        <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              ref={fileInputRef}
              style={{ display: 'none' }}
            />
            <IconButton 
              color="primary" 
              onClick={() => fileInputRef.current.click()}
              disabled={loading}
            >
              <ImageIcon />
            </IconButton>
            {imagePreview && (
              <Button
                variant="outlined"
                color="error"
                size="small"
                onClick={() => {
                  setImage(null);
                  setImagePreview(null);
                }}
              >
                Remove Image
              </Button>
            )}
          </Box>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Type your question or upload an image..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
            disabled={loading}
            multiline
            maxRows={4}
            sx={{ 
              '& .MuiOutlinedInput-root': {
                borderRadius: '20px',
                backgroundColor: 'background.paper'
              }
            }}
          />
        </Box>
        <Button 
          variant="contained" 
          onClick={handleSend}
          disabled={loading || (!input.trim() && !image)}
          sx={{ 
            height: '56px',
            borderRadius: '20px',
            bgcolor: 'primary.main',
            '&:hover': { bgcolor: 'primary.dark' }
          }}
        >
          {loading ? <CircularProgress size={24} /> : "Send"}
        </Button>
      </Box>
    </Box>
  );
}

