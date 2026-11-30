const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true }, // jaise: codefolio.com/username[cite: 10]
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    templateId: { type: String, default: 'template1' }, // kaunsa template select kiya hai[cite: 10]
    
    //Lord Naman Enters the Chat😎
    profile: {
        name: { type: String },
        bio: { type: String },
        resumeUrl: { type: String },
        socials: {
            github: { type: String },
            linkedin: { type: String },
            twitter: { type: String }
        }
    },

    // Bolo Jai Mata di 🙏
    projects: [{
        title: { type: String },
        description: { type: String },
        techStack: [String], // Array of technologies
        repoLink: { type: String },
        liveLink: { type: String },
        screenshot: { type: String }
    }],

    // Time lagta hai acchi chizo......hahahahaha😎
    skills: {
        frontend: [String],
        backend: [String],
        devops: [String]
    }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);