# 🔑 AI Video Generation Setup Guide

## Enable Real AI Video Generation in ViralForge

This guide shows you how to connect real AI video generation services to create actual videos from your scripts.

---

## 🎯 What You'll Get

✅ **Script → Video**: AI generates video clips from your text scripts  
✅ **Multiple AI Providers**: Choose from Runway, Pika Labs, or Stability AI  
✅ **Cost Control**: Minimal API usage with smart batching  
✅ **Progress Tracking**: Real-time generation status  
✅ **Fallback System**: Graceful degradation if services are unavailable  

---

## 🚀 Quick Setup (5 Minutes)

### Step 1: Get API Keys

Choose one AI provider to start:

#### Option A: Runway ML (Recommended) 🏃‍♂️
- **Website**: [runwayml.com](https://runwayml.com)
- **Best For**: High quality, affordable video generation
- **Cost**: ~$0.05-0.10 per 3-second clip
- **Signup**: Free tier available

#### Option B: Pika Labs 🎬
- **Website**: [pika.style](https://pika.style)
- **Best For**: Creative, artistic video styles
- **Cost**: ~$0.03-0.08 per clip
- **Signup**: Free trial

#### Option C: Stability AI ⚡
- **Website**: [stability.ai](https://stability.ai)
- **Best For**: Fast generation, stable output
- **Cost**: ~$0.02-0.05 per clip
- **Signup**: Free tier available

### Step 2: Configure API Key

1. **Open** `ai-video-integration.js`
2. **Find** line 7:
   ```javascript
   this.apiKeys = {
       runway: 'RUNWAY_API_KEY', // Replace with your key
   ```
3. **Replace** with your actual API key:
   ```javascript
   this.apiKeys = {
       runway: 'sk-your-actual-api-key-here',
   ```
4. **Save** the file

### Step 3: Test It

1. **Open** ViralForge (`index.html`)
2. **Generate** a script in "AI Script Generator"
3. **Click** "Generate Video with AI"
4. **Wait** 1-2 minutes for AI generation
5. **Download** your video!

---

## 💰 Cost Optimization

### How to Minimize Costs:

#### 1. Use Shorter Scripts
- **15-second videos**: ~$0.15 per video
- **30-second videos**: ~$0.30 per video
- **60-second videos**: ~$0.60 per video

#### 2. Choose Your AI Provider Wisely
| Provider | Quality | Speed | Cost | Best For |
|----------|---------|--------|------|----------|
| Stability | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Lowest | Quick drafts |
| Pika | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Low | Creative content |
| Runway | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | Medium | Professional |

#### 3. Batch Generation
- Generate multiple scenes in one session
- Cache results locally
- Reuse similar prompts

### Estimated Monthly Costs:

**Light Usage** (10 videos/month): ~$1.50-3.00  
**Regular Usage** (50 videos/month): ~$7.50-15.00  
**Heavy Usage** (200 videos/month): ~$30.00-60.00  

---

## 🔧 Advanced Configuration

### Custom API Endpoints

If you have enterprise access or custom endpoints:

```javascript
this.baseUrls = {
    runway: 'https://api.runwayml.com/v1',
    pika: 'https://api.pika.style/v1',
    stability: 'https://api.stability.ai/v1',
    // Add your custom endpoint
    custom: 'https://your-custom-api.com/v1'
};
```

### Environment Variables (Recommended)

For production use, store API keys securely:

```javascript
// In production, use environment variables
this.apiKeys = {
    runway: process.env.RUNWAY_API_KEY || 'RUNWAY_API_KEY',
    pika: process.env.PIKA_API_KEY || 'PIKA_API_KEY',
    stability: process.env.STABILITY_API_KEY || 'STABILITY_API_KEY'
};
```

### Rate Limiting

Configure request limits to avoid API throttling:

```javascript
class AIVideoGenerator {
    constructor() {
        this.requestQueue = [];
        this.maxConcurrentRequests = 2;
        this.requestDelay = 2000; // 2 seconds between requests
    }
    
    async generateVideoFromScript(scriptText, provider) {
        // Implement queue system for rate limiting
        return await this.processInQueue(scriptText, provider);
    }
}
```

---

## 🎨 Prompt Engineering Tips

### Better Prompts = Better Videos

#### Good Prompt:
```
"A busy street market during daytime. A person approaches a vegetable stall casually. Shot in vertical 9:16 format, good lighting, realistic."
```

#### Great Prompt:
```
"A busy street market during daytime, warm sunlight, authentic atmosphere. A person in casual clothes approaches a colorful vegetable stall. They pretend to steal lettuce and run. Another person jumps up to chase them. Comedic timing, vertical 9:16 format, realistic movements, good composition, stable camera."
```

#### Key Elements to Include:
- **Setting**: "street market", "indoor cafe", "park"
- **Action**: "approaches", "pretends to steal", "runs"
- **Style**: "realistic", "comedic timing", "authentic"
- **Technical**: "vertical 9:16", "good lighting", "stable camera"
- **Mood**: "warm sunlight", "cheerful atmosphere"

### Avoid These in Prompts:
❌ "Professional studio lighting"  
❌ "Cinematic quality"  
❌ "Movie-style effects"  
❌ Complex camera movements  
❌ Unrealistic scenarios  

---

## 🚨 Troubleshooting

### Common Issues & Solutions

#### Issue: "API Key Invalid"
**Solution**: 
- Check your API key is correct
- Verify the key has video generation permissions
- Ensure billing is set up on the provider

#### Issue: "Generation Timeout"
**Solution**:
- Reduce script complexity
- Use shorter duration (15s instead of 60s)
- Try a different AI provider
- Check your internet connection

#### Issue: "Poor Video Quality"
**Solution**:
- Improve your prompts (see Prompt Engineering section)
- Use higher-end AI models if available
- Generate multiple versions and pick the best

#### Issue: "Rate Limit Exceeded"
**Solution**:
- Wait before making new requests
- Use the queue system in the code
- Upgrade your API plan

#### Issue: "Network Error"
**Solution**:
- Check internet connection
- Verify API endpoints are accessible
- Try a different provider

---

## 📊 Performance Optimization

### For Better Results:

#### 1. Script Structure
```
Scene 1 (0-3s): Simple action, clear subjects
Scene 2 (3-6s): Main action, movement
Scene 3 (6-9s): Reaction/reveal
```

#### 2. Prompt Strategy
- **Start simple**: Basic scene description
- **Add context**: Location, time, atmosphere  
- **Specify format**: "vertical 9:16"
- **Quality keywords**: "realistic", "good lighting"

#### 3. Generation Settings
- **Duration**: 3-4 seconds per scene (sweet spot)
- **Resolution**: Use provider's default
- **Aspect Ratio**: Always 9:16 for TikTok/Reels

---

## 🔄 Integration Options

### Option 1: Full Cloud (Current)
- AI generation in the cloud
- Best quality, requires internet
- Uses external APIs

### Option 2: Hybrid Approach
- Use local processing for simple clips
- Cloud for complex generation
- Best balance of cost and quality

### Option 3: Local-Only (Future)
- All processing on your device
- No API costs
- Limited by device capabilities

---

## 🎯 Workflow Examples

### Example 1: Quick TikTok Prank
```
1. Generate script (30s prank format)
2. Generate video with AI (3 scenes, 30s total)
3. Download and upload to TikTok
4. Total time: 5 minutes, ~$0.30
```

### Example 2: Story Time Content
```
1. Generate script (60s story format)
2. Generate video with AI (6 scenes, 60s total)
3. Add background music and text overlays
4. Export for Instagram Reels
5. Total time: 10 minutes, ~$0.60
```

### Example 3: Tutorial Video
```
1. Generate script (30s step-by-step)
2. Generate video with AI (3 scenes)
3. Add voiceover and graphics
4. Export for YouTube Shorts
5. Total time: 15 minutes, ~$0.30
```

---

## 📈 Best Practices

### For Maximum Success:

1. **Start Small**: Begin with 15-second videos
2. **Test Prompts**: Try different descriptions
3. **Monitor Costs**: Keep track of usage
4. **Save Assets**: Cache successful videos
5. **Plan Batches**: Generate multiple videos together
6. **Use Fallbacks**: Always have manual editing option

### Quality Checklist:
✅ Clear, specific prompts  
✅ Appropriate video length  
✅ Good scene structure  
✅ Consistent style  
✅ Proper aspect ratio (9:16)  
✅ Realistic scenarios  

---

## 🆘 Support & Resources

### Getting Help:

1. **Check Provider Docs**: Each AI service has detailed documentation
2. **Community Forums**: Reddit r/MachineLearning, Discord servers
3. **ViralForge Issues**: Check our documentation first

### Learning Resources:
- **Runway ML Docs**: [docs.runwayml.com](https://docs.runwayml.com)
- **Pika Labs Guide**: [pika.style/docs](https://pika.style/docs)
- **Stability AI Examples**: [stability.ai/examples](https://stability.ai/examples)

---

## 🎉 You're Ready!

**With these settings, ViralForge will:**
- Generate real videos from your scripts
- Cost you only a few cents per video
- Provide professional-quality results
- Handle errors gracefully
- Save you hours of manual editing

**Start creating AI-generated viral videos now!** 🚀

---

*Remember: The key to success is starting simple and iterating based on results. Your first AI-generated video won't be perfect, but it will give you a solid foundation to build upon!*
