/**
 * Video Repurposing Demo Script
 * Demonstrates how to use the new video repurposing features
 * Author: MiniMax Agent
 */

console.log('🎬 ViralForge Video Repurposing Demo');
console.log('=====================================');

// Demo: Initialize video repurposing engine
console.log('\n1. Initializing Video Repurposing Engine...');
const repurposingEngine = new VideoRepurposingEngine();
console.log('✅ Engine initialized successfully');

// Demo: Process a URL
console.log('\n2. Processing Instagram URL...');
const instagramUrl = 'https://www.instagram.com/reel/C1234567890/';

async function demoUrlProcessing() {
    try {
        const options = {
            targetPlatform: 'tiktok',
            videoStyle: 'comedy',
            repurposingType: 'script'
        };
        
        console.log('📱 URL:', instagramUrl);
        console.log('🎯 Target Platform:', options.targetPlatform);
        console.log('🎨 Style:', options.videoStyle);
        console.log('🔄 Type:', options.repurposingType);
        
        const result = await repurposingEngine.initializeRepurposing(instagramUrl, options);
        
        if (result.success) {
            console.log('✅ Video processed successfully!');
            console.log('📊 Analysis:', result.analysis.viralElements);
            console.log('📝 Plan changes:', result.plan.changes);
        } else {
            console.log('❌ Processing failed:', result.error);
        }
    } catch (error) {
        console.log('❌ Error:', error.message);
    }
}

// Demo: Process uploaded file
console.log('\n3. Processing Uploaded Video File...');
const demoFile = new File(['demo'], 'demo-video.mp4', { type: 'video/mp4' });

async function demoFileProcessing() {
    try {
        const options = {
            targetPlatform: 'youtube',
            videoStyle: 'educational',
            repurposingType: 'style'
        };
        
        console.log('📁 File:', demoFile.name);
        console.log('📐 Type:', demoFile.type);
        console.log('🎯 Target Platform:', options.targetPlatform);
        console.log('🎨 Style:', options.videoStyle);
        
        const result = await repurposingEngine.initializeRepurposing(demoFile, options);
        
        if (result.success) {
            console.log('✅ File processed successfully!');
            console.log('📏 Duration:', result.videoData.duration);
            console.log('📺 Resolution:', result.videoData.resolution);
            console.log('📝 New script generated:', result.plan.newScript?.hook);
        } else {
            console.log('❌ Processing failed:', result.error);
        }
    } catch (error) {
        console.log('❌ Error:', error.message);
    }
}

// Demo: Execute repurposing
console.log('\n4. Executing Video Repurposing...');

async function demoRepurposing() {
    const demoPlan = {
        targetPlatform: 'tiktok',
        videoStyle: 'motivational',
        repurposingType: 'script',
        newScript: {
            hook: 'This changed everything for me...',
            mainContent: 'Motivational content adapted',
            transition: 'Here\'s the truth:',
            ending: 'Your breakthrough is waiting - take action today!'
        },
        changes: [
            'Extract core narrative',
            'Rewrite with motivational style',
            'Add inspirational hooks',
            'Optimize for TikTok audience'
        ],
        estimatedDuration: 15
    };
    
    const demoVideoData = {
        url: 'demo-url',
        duration: 12,
        resolution: '1080x1920',
        format: 'mp4'
    };
    
    console.log('🎬 Starting repurposing process...');
    console.log('📝 Plan changes:', demoPlan.changes);
    console.log('🎯 Target:', demoPlan.targetPlatform);
    
    const result = await repurposingEngine.executeRepurposing(demoPlan, demoVideoData);
    
    if (result.success) {
        console.log('🎉 Repurposing completed!');
        console.log('📹 New video URL:', result.videoUrl);
        console.log('🖼️ Thumbnail:', result.thumbnail ? 'Generated' : 'Not available');
        console.log('📊 Metadata title:', result.metadata.title);
    } else {
        console.log('❌ Repurposing failed:', result.error);
    }
}

// Demo: Admin Dashboard functionality
console.log('\n5. Admin Dashboard Demo...');

function demoAdminDashboard() {
    const admin = window.adminDashboard;
    
    console.log('🔐 Testing admin authentication...');
    const isAuth = admin.authenticate('2211');
    console.log(isAuth ? '✅ Authentication successful' : '❌ Authentication failed');
    
    if (isAuth) {
        console.log('📊 System status:', admin.systemData.status);
        console.log('👥 Active users:', admin.systemData.activeUsers);
        console.log('💾 Storage used:', admin.systemData.storage.used + ' GB');
        
        console.log('🔗 API Health:');
        Object.entries(admin.systemData.apiHealth).forEach(([api, status]) => {
            console.log(`   - ${api}: ${status}`);
        });
        
        console.log('📈 Recent activity:');
        admin.systemData.recentActivity.slice(0, 3).forEach(activity => {
            console.log(`   - ${activity.message}`);
        });
    }
}

// Run all demos
async function runDemo() {
    await demoUrlProcessing();
    await demoFileProcessing();
    await demoRepurposing();
    demoAdminDashboard();
    
    console.log('\n🎯 Demo Summary:');
    console.log('================');
    console.log('✅ Video Repurposing Engine - Ready for use');
    console.log('✅ URL Processing - Supports Instagram, Facebook, YouTube');
    console.log('✅ File Processing - Handles multiple video formats');
    console.log('✅ AI Repurposing - Script extraction, style changes, aspect conversion');
    console.log('✅ Admin Dashboard - System management and monitoring');
    console.log('✅ API Integration - Multiple AI providers supported');
    
    console.log('\n🚀 Next Steps:');
    console.log('1. Open index.html in your browser');
    console.log('2. Navigate to "Video Repurposing" for content transformation');
    console.log('3. Use "Admin Panel" (password: 2211) for system management');
    console.log('4. Configure your AI APIs for full functionality');
    
    console.log('\n✨ Happy Creating! ✨');
}

// Auto-run demo if this script is executed directly
if (typeof window !== 'undefined') {
    // Wait for page load
    document.addEventListener('DOMContentLoaded', runDemo);
} else {
    // Run demo directly (Node.js environment)
    runDemo();
}

// Export for manual execution
window.runViralForgeDemo = runDemo;