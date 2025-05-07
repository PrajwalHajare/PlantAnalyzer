import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  Box,
  Button,
  Container,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  FormLabel,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Select,
  TextField,
  Typography
} from "@mui/material";
import { useState } from "react";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_APP_GEMINI_API);

export default function DiseaseDetectionForm() {
  const [crop, setCrop] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [region, setRegion] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [userId,setUserId] = useState(JSON.parse(localStorage.getItem('current-user')).farmer_id)

  const renderDiseaseTreatments = (treatment) => (
    <Box sx={{ mt: 2 }}>
      {Object.entries(treatment).map(([disease, treatments], index) => (
        <Box key={index} sx={{ mb: 3 }}>
          <Typography variant="subtitle1" gutterBottom sx={{ color: 'secondary.main' }}>
            {disease}
          </Typography>
          <List dense>
            {treatments.map((treatment, tIndex) => (
              <ListItem key={tIndex}>
                <ListItemText primary={`• ${treatment}`} />
              </ListItem>
            ))}
          </List>
          <Divider sx={{ my: 2 }} />
        </Box>
      ))}
    </Box>
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      const prompt = `Act as a plant disease expert. Analyze these symptoms for ${crop} crops in ${region}:
                      Symptoms: ${symptoms}
                      Provide response in strict JSON format with these keys:
                      {
                        "predictedDisease": "disease name",
                        "treatment": {
                          "Disease1": ["treatment1", "treatment2"],
                          "Disease2": ["treatment1", "treatment2"]
                        }
                      }
                      Only JSON without any other text or formatting.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonString = text
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();
      
      try {
        const parsedResult = JSON.parse(jsonString);
        if (!parsedResult.predictedDisease || !parsedResult.treatment) {
          throw new Error("Invalid response format from API");
        }
        console.log(userId)
        const response = await fetch('http://localhost:3000/history',{
          method:'POST',
          headers:{
            'Content-Type':"application/json"
          },
          body:JSON.stringify({
            userId,
            crop,
            symptoms,
            region,
            predictedDisease: parsedResult.predictedDisease,
            treatments: parsedResult.treatment
          })
        })
        setResult(parsedResult);
        setOpenDialog(true);
      } catch (error) {
        console.error("JSON parsing error:", error);
        alert("Error parsing response from API");
      }
    } catch (error) {
      console.error("Detection error:", error);
      alert("Error detecting disease. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Box sx={{ p: 3, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
        <Typography variant="h5" gutterBottom sx={{ color: 'primary.main', fontWeight: 'bold' }}>
          Plant Disease Detection
        </Typography>

        <form onSubmit={handleSubmit}>
          <FormControl fullWidth sx={{ mb: 3 }}>
            <FormLabel>Crop Name</FormLabel>
            <TextField
              required
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              placeholder="Enter crop name"
              variant="outlined"
            />
          </FormControl>

          <FormControl fullWidth sx={{ mb: 3 }}>
            <FormLabel>Symptoms</FormLabel>
            <TextField
              required
              multiline
              rows={4}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="Describe symptoms"
              variant="outlined"
            />
          </FormControl>

          <FormControl fullWidth sx={{ mb: 3 }}>
            <FormLabel>Region</FormLabel>
            <Select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              displayEmpty
              required
            >
              <MenuItem value="" disabled>Select Region</MenuItem>
              <MenuItem value="Maharashtra">Maharashtra</MenuItem>
              <MenuItem value="Punjab">Punjab</MenuItem>
              <MenuItem value="Tamil Nadu">Tamil Nadu</MenuItem>
              <MenuItem value="Karnataka">Karnataka</MenuItem>
            </Select>
          </FormControl>

          <Button 
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            disabled={loading}
            sx={{ py: 1.5 }}
          >
            {loading ? "Analyzing..." : "Detect Disease"}
          </Button>
        </form>

        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
          <DialogTitle>
            Diagnosis Results: {result?.predictedDisease}
          </DialogTitle>
          <DialogContent dividers>
            {result?.treatment && (
              <>
                <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                  Recommended Treatment Plan
                </Typography>
                {renderDiseaseTreatments(result.treatment)}
                <Typography variant="body2" sx={{ mt: 2, fontStyle: 'italic' }}>
                  Note: Always follow manufacturer instructions and consult local agricultural experts for region-specific recommendations.
                </Typography>
              </>
            )}
          </DialogContent>
        </Dialog>
      </Box>
    </Container>
  );
}