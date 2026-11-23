> File: requirements.md
>
> Author: Ben Garratt
>
> AI: 0% (No AI)

# 1 UI & UX

## 1 Layout and Formatting

1. The system **must** have as few options as possible to keep it simple whilst still having all the features needed

### 1 Colour Scheme

1. The System **must** follow a consistent colour scheme
2. Primary Colour **must** be xxx
3. Secondary Colour **must** be xxx
4. Text Colour **must** be black
5. User textbox colour **must** be xxx
6. Historical figure textbox colour **must** be xxx

### 2 Image of historical figure

1. Image of historical figure **must** be on left side of chat box
2. Image of historical figure **must** be a significant enough size to be the main focus point
3. The system **could** have the image move as text appears

### 3 Message UI

1. The system **must** show a text input box in the bottom center of the screen with a similar design to a search bar
2. The system **must** have a chat box starting from the top of the text input box and ending just below the top of the screen
3. The system **must** show an uneditable text box showing ai response
4. The system **must** have ai responses appear on the left side of chat box
5. The system **must** have the users messages appear on the right side of the chat box
6. The system **must** have a submit button the sends the inputted request to backend
7. The system **must** transfer messages between frontend and backend via a JSON file
8. The system **must** show historical figure messages on left of message box
9. The system **should** have recommended preset questions
10. The system **should** have an indicator whilst waiting for backend response

#### 4 Accessability

##### 1 Perceivable

1. The system **must** have clearly labeled features
2. The system **must** have captions for audio
3. The system **must** have alt text for images

##### 2 Operable

1. The system **must** have Keyboard only access
2. The system **must** not induce seizures
3. The system **must** have a magnifier option
3. The system **should** have customisable shortcuts
4. The system **should** have onscreen keyboard option


##### 3 Understandable

1. The system **must** indicate language
2. The system **must** be compatible with a screen reader
3. The system **must** stay consistent in design
4. The system **must** have proper contrast (minimum 4.5 to 1)
5. the system **must** be predictable (Jakob’s Law)

##### 4 Robust
1. The system **could** have mobile compatibility


## 2 Audio

1. The system **must** play audio corresponding to the response given
2. The system **must** allow users to change this volume

## 2 Messaging

### 1 Chat handling

1. The system **must** respond fully in character
2. The system **must** produce coherent, grammatically correct responses
3. The system **must** retain information from previously in 1 conversation
4. The system **must** be able to have a logical back and forth conversation with the user
5. The system **must** produce relevant, historically accurate responses
6. The system **must** minimise unsupported claims and fabricated information
7. The system **could** be capable of understanding and generating text in multiple languages

### 2 Message history

1. The system **must** show user previous conversations
2. The system **must** give previous conversations a fitting title
3. The system **must** allow deletion of prior conversations
4. The system **should** allow references between past and current conversations

# 2 Architecture

## 1 Requests

1. The system **must** run as a React frontend with an Express backend, written in TypeScript
2. The system **must** send a request to backend when submit is hit
3. The system **must** send backend response to frontend
4. The system **should** display response 1 character at a time rather than waiting for full response to generate and then upload at once

## 2 Security

1. The system **must** ensure messages cannot execute operations
2. The system **must** respond to prompt injections appropriately
3. he system **must** validate user input before processing requests
4. The system **must** handle invalid input and unexpected requests without crashing
5. The system **must** identify inappropriate requests and respond appropriately
6. The system **must** comply with the EU AI act
7. The system **should** encrypt files over transmission
8. The system **should** only allow users to access conversations and account resources they are permitted to access
