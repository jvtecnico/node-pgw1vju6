const express = require('express');
const Alexa = require('ask-sdk-core');
const app = express();
app.use(express.json());

const canalesPrueba = {
    "la 1": "https://rtvehd-live.rtve.es/rtve/la1_hd.m3u8",
    "la uno": "https://rtvehd-live.rtve.es/rtve/la1_hd.m3u8",
    "antena 3": "https://atresmedia-live.secure.footprint.net/live/antena3/index.m3u8"
};

const LaunchRequestHandler = {
    canHandle(handlerInput) { return Alexa.getRequestType(handlerInput.requestEnvelope) === 'LaunchRequest'; },
    handle(handlerInput) {
        return handlerInput.responseBuilder.speak('Tele conectada externamente. ¿Qué canal pongo?').getResponse();
    }
};

const HelloWorldIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'HelloWorldIntent';
    },
    handle(handlerInput) {
        let canalSolicitado = Alexa.getSlotValue(handlerInput.requestEnvelope, 'nombreCanal');
        if (!canalSolicitado) return handlerInput.responseBuilder.speak('¿Qué canal?').getResponse();
        const urlVideo = canalesPrueba[canalSolicitado.toLowerCase().trim()];
        if (urlVideo) {
            return handlerInput.responseBuilder.speak(`Poniendo ${canalSolicitado}`).addVideoAppLaunchDirective(urlVideo, canalSolicitado).getResponse();
        }
        return handlerInput.responseBuilder.speak('No tengo ese canal.').getResponse();
    }
};

const SkillBuilder = Alexa.SkillBuilders.custom().addRequestHandler(LaunchRequestHandler, HelloWorldIntentHandler);
const skill = SkillBuilder.create();

app.post('/', async (req, res) => {
    const response = await skill.invoke(req.body);
    res.json(response);
});

app.listen(process.env.PORT || 3000, () => console.log('Alexa lista'));