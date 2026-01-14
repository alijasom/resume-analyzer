SKILLS = ["pytthon","java","javascript","c","c#","c++","react","flask","django","api","html","css",
          "git","github","machine learning"]

def extract_skills(text):
    text= text.lower()
    return {skill for skill in SKILLS if skill in text}

def match_score(resume_skills, job_skills):
    if not job_skills:
        return 0
    return round(len(resume_skills & job_skills) / len(job_skills) *100,2)