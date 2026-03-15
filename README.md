# Mission 3 — Job Interview Practice App

A web application that simulates a real job interview using Google's Gemini AI. 
Users enter a job title and practice answering interview questions in a 
conversational format.

## Features

- Enter any job title to get role-specific interview questions
- AI interviewer adapts questions based on your answers
- Minimum 6 questions per session
- End the interview at any time to receive a detailed performance assessment
- Rating out of 10 with specific feedback on strengths and improvements
- Press Enter or click Send to submit responses

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Google Gemini API (gemini-2.5-flash)

## Setup

1. Clone the repository
   git clone https://github.com/QuasarViewing/mission-3.git

2. Get a free Gemini API key at aistudio.google.com

3. Open script.js and replace the API_KEY value with your key

4. Open index.html in your browser — no installation required

## Usage

1. Type a job title in the Job Title field
2. Type your first message to begin the interview
3. Answer each question naturally — the AI adapts to your responses
4. Type "end interview", "done", or "finished" to receive your assessment

## How It Works

The app maintains a conversation history array that grows with each message. 
Every API call sends the full history to Gemini so it can respond in context. 
The system prompt defines the interviewer persona and rules without hardcoding 
any specific questions.

## Notes

Built as part of Mission Ready Level 5 — AI Powered Developer programme.