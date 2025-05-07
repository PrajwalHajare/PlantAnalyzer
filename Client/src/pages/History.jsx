import { Close as CloseIcon, History as HistoryIcon } from '@mui/icons-material';
import {
  Box,
  Button,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography
} from '@mui/material';
import { useEffect, useState } from 'react';

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:3000/history', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'id': JSON.parse(localStorage.getItem('current-user')).farmer_id
          }
        });
        
        if (!response.ok) throw new Error('Failed to fetch history');
        const data = await response.json();
        
     
        const parsedData = data.map(item => ({
          ...item,
          treatments: typeof item.treatments === 'string' ? 
            JSON.parse(item.treatments) : 
            item.treatments
        }));
        
        setHistory(parsedData);
      } catch (error) {
        console.error('Error fetching history:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const handleOpenModal = (item) => {
    setSelectedItem(item);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedItem(null);
  };

  const renderTreatments = (treatments) => {
    // Ensure treatments is an object
    if (!treatments || typeof treatments !== 'object') {
      return <Typography variant="body2">No treatment information available</Typography>;
    }

    return (
      <List dense>
        {Object.entries(treatments).map(([disease, treatmentList]) => (
          <Box key={disease} sx={{ ml: 2 }}>
            <Typography variant="body2" sx={{ fontStyle: 'italic', fontWeight: 'bold' }}>
              {disease}:
            </Typography>
            {Array.isArray(treatmentList) ? (
              treatmentList.map((treatment, idx) => (
                <ListItem key={idx} sx={{ py: 0, pl: 2 }}>
                  <ListItemText primary={`• ${treatment}`} />
                </ListItem>
              ))
            ) : (
              <ListItem sx={{ py: 0, pl: 2 }}>
                <ListItemText primary={`• ${treatmentList}`} />
              </ListItem>
            )}
          </Box>
        ))}
      </List>
    );
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
        <HistoryIcon sx={{ mr: 1 }} /> Detection History
      </Typography>
      
      {history.length === 0 ? (
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <Typography>No detection history found</Typography>
        </Paper>
      ) : (
        <List sx={{ bgcolor: 'background.paper' }}>
          {history.map((item, index) => (
            <Box 
              key={item.id} 
              component={Paper} 
              sx={{ 
                mb: 2, 
                p: 2,
                cursor: 'pointer',
                '&:hover': {
                  boxShadow: 2,
                  borderLeft: '4px solid',
                  borderColor: 'primary.main'
                }
              }}
              onClick={() => handleOpenModal(item)}
            >
              <ListItem disablePadding>
                <ListItemText
                  primary={`Crop: ${item.crop_type}`}
                  secondary={`Detected on: ${new Date(item.detection_date).toLocaleString()}`}
                />
              </ListItem>
              <Typography variant="body2" sx={{ mt: 1 }}>
                <strong>Predicted Disease:</strong> {item.predicted_disease}
              </Typography>
              {index < history.length - 1 && <Divider sx={{ my: 2 }} />}
            </Box>
          ))}
        </List>
      )}

      {/* Modal for detailed view */}
      <Dialog
        open={openModal}
        onClose={handleCloseModal}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">Detection Details</Typography>
            <IconButton onClick={handleCloseModal}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {selectedItem && (
            <>
              <Typography variant="subtitle1" gutterBottom>
                <strong>Crop:</strong> {selectedItem.crop_type}
              </Typography>
              <Typography variant="body2" gutterBottom>
                <strong>Detection Date:</strong> {new Date(selectedItem.detection_date).toLocaleString()}
              </Typography>
              <Typography variant="body2" gutterBottom>
                <strong>Region:</strong> {selectedItem.region}
              </Typography>
              <Typography variant="body2" gutterBottom sx={{ color: 'secondary.main' }}>
                <strong>Predicted Disease:</strong> {selectedItem.predicted_disease}
              </Typography>
              
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle1" gutterBottom>
                  <strong>Symptoms:</strong>
                </Typography>
                <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
                  {selectedItem.symptoms}
                </Typography>
              </Box>
              
              <Box sx={{ mt: 3 }}>
                <Typography variant="subtitle1" gutterBottom>
                  <strong>Recommended Treatments:</strong>
                </Typography>
                {renderTreatments(selectedItem.treatments)}
              </Box>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default HistoryPage;