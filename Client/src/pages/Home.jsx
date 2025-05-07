import {
  ArrowForward as ArrowForwardIcon,
  Insights as InsightsIcon,
  Spa as PlantIcon,
  Science as ScienceIcon,
  Healing as TreatmentIcon
} from '@mui/icons-material';
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid,
  TextField,
  Typography
} from '@mui/material';
import React from 'react';

const HomePage = () => {
  return (
    <Box sx={{ 
      flexGrow: 1,
      backgroundColor: '#ffffff',
      minHeight: '100vh'
    }}>
      {/* Hero Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography 
              variant="h2" 
              component="h1" 
              gutterBottom 
              sx={{ 
                fontWeight: 700,
                color: 'text.primary',
                lineHeight: 1.2
              }}
            >
              AI-Powered Plant Health Assistant
            </Typography>
            <Typography 
              variant="h5" 
              gutterBottom 
              sx={{ 
                mb: 4,
                color: 'text.secondary',
                lineHeight: 1.6
              }}
            >
              Detect plant diseases early with our symptom-based analysis. No cameras needed - just describe what you see.
            </Typography>
            <Button 
              variant="contained" 
              size="large"
              endIcon={<ArrowForwardIcon />}
              href="/detect-disease"
              sx={{ 
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 600,
                borderRadius: 2
              }}
            >
              Start Diagnosis
            </Button>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM9EYhJ13gVpPCmgdHrjdGXM3K-NHR0OgHIA&s"
              alt="Plant health analysis"
              sx={{ 
                width: '100%',
                borderRadius: 2,
                boxShadow: 3
              }}
            />
          </Grid>
        </Grid>
      </Container>

      {/* Symptom Input Section */}
      <Container maxWidth="md" sx={{ mb: 8 }}>
        <Box sx={{ 
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
          p: 4,
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)'
        }}>
          <Typography 
            variant="h5" 
            gutterBottom 
            sx={{ 
              mb: 3,
              fontWeight: 600,
              textAlign: 'center'
            }}
          >
            Describe Your Plant's Condition
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            variant="outlined"
            placeholder="Example: My tomato plant has yellow leaves with brown spots on the edges..."
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
              }
            }}
          />
          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Button 
              variant="outlined" 
              color="primary"
              size="large"
              sx={{
                px: 4,
                fontWeight: 600
              }}
            >
              Analyze Symptoms
            </Button>
          </Box>
        </Box>
      </Container>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ mb: 10 }}>
        <Typography 
          variant="h4" 
          component="h2" 
          gutterBottom 
          sx={{ 
            textAlign: 'center',
            fontWeight: 700,
            mb: 6
          }}
        >
          How Our Detection Works
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ 
              height: '100%', 
              display: 'flex',
              flexDirection: 'column',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              boxShadow: 'none'
            }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ 
                  display: 'flex',
                  justifyContent: 'center',
                  mb: 3
                }}>
                  <PlantIcon color="primary" sx={{ fontSize: 48 }} />
                </Box>
                <Typography 
                  variant="h6" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 600,
                    textAlign: 'center'
                  }}
                >
                  Symptom Input
                </Typography>
                <Typography variant="body1" sx={{ textAlign: 'center' }}>
                  Describe visible symptoms like discoloration, spots, or growth patterns.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ 
              height: '100%', 
              display: 'flex',
              flexDirection: 'column',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              boxShadow: 'none'
            }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ 
                  display: 'flex',
                  justifyContent: 'center',
                  mb: 3
                }}>
                  <ScienceIcon color="primary" sx={{ fontSize: 48 }} />
                </Box>
                <Typography 
                  variant="h6" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 600,
                    textAlign: 'center'
                  }}
                >
                  AI Analysis
                </Typography>
                <Typography variant="body1" sx={{ textAlign: 'center' }}>
                  Our model compares symptoms against thousands of plant disease patterns.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ 
              height: '100%', 
              display: 'flex',
              flexDirection: 'column',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              boxShadow: 'none'
            }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ 
                  display: 'flex',
                  justifyContent: 'center',
                  mb: 3
                }}>
                  <InsightsIcon color="primary" sx={{ fontSize: 48 }} />
                </Box>
                <Typography 
                  variant="h6" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 600,
                    textAlign: 'center'
                  }}
                >
                  Instant Diagnosis
                </Typography>
                <Typography variant="body1" sx={{ textAlign: 'center' }}>
                  Receive potential disease matches with confidence ratings.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ 
              height: '100%', 
              display: 'flex',
              flexDirection: 'column',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              boxShadow: 'none'
            }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ 
                  display: 'flex',
                  justifyContent: 'center',
                  mb: 3
                }}>
                  <TreatmentIcon color="primary" sx={{ fontSize: 48 }} />
                </Box>
                <Typography 
                  variant="h6" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 600,
                    textAlign: 'center'
                  }}
                >
                  Treatment Plan
                </Typography>
                <Typography variant="body1" sx={{ textAlign: 'center' }}>
                  Get customized treatment recommendations for your specific issue.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Divider */}
      <Divider sx={{ my: 2 }} />

      {/* Call to Action */}
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography 
          variant="h4" 
          component="h2" 
          gutterBottom 
          sx={{ 
            fontWeight: 700,
            mb: 3
          }}
        >
          Protect Your Plants Today
        </Typography>
        <Typography 
          variant="h6" 
          gutterBottom 
          sx={{ 
            mb: 4,
            color: 'text.secondary'
          }}
        >
          Early detection can save your plants and improve your harvest.
        </Typography>
        <Button 
          variant="contained" 
          size="large"
          endIcon={<ArrowForwardIcon />}
          href="/detect"
          sx={{ 
            px: 6,
            py: 1.5,
            fontSize: '1rem',
            fontWeight: 600,
            borderRadius: 2
          }}
        >
          Begin Plant Analysis
        </Button>
      </Container>
    </Box>
  );
};

export default HomePage;