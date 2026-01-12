const { SCREEN_HEIGHT, STYLE, SCREEN_WIDTH } = require("../magic_numbers")

/** @type {Record<Mission, string>} */
const missionLabel = {
    NONE: '',
    FIND_WARP_DRIVE: "Find the warp drive",
    FIND_BOSS: "Find the Venusian Flagship",
}

const hull = {
    x: 60,
    y: -18,
    width: 200,
    height: 20,
}

const PADDING = 4

/** @type {GameObject} */
const gameobject_module_ui = {
    init: (gamestate, world, json, event_handler) => {
        
    },
    update: (gamestate, world) => {
        if (gamestate.equipment.find(x=>x==='WARP_DRIVE')) gamestate.mission = "FIND_BOSS"
    },
    draw: (render_pass, gamestate, world, context, spritesheets) => {
        if (render_pass !== 'RENDER_UI') return
        {
            // Debug
            context.fillStyle = 'gray'
            context.font = "18px sans-serif"
            context.fillText(gamestate.player_control?.type ?? '', 800, 30)
            context.fillText(gamestate.player_control?.id ?? '', 800, 45)
        }
        {
            // Mission
            context.save()
            context.translate(STYLE.PADDING, SCREEN_HEIGHT / 2)

            context.textAlign = 'left'
            
            context.fillStyle = 'gray'
            context.font = "18px sans-serif"
            context.fillText('Mission', 0, -20)
            
            context.beginPath()
            context.moveTo(0, -16)
            context.lineTo(180, -16)
            context.strokeStyle = 'white'
            context.stroke()
            context.font = "22px sans-serif"
            context.fillStyle = 'white'
            context.fillText(missionLabel[gamestate.mission], 0, 6)

            context.restore()
        }

        {
            // HUD

            context.save()
            context.translate(STYLE.PADDING, SCREEN_HEIGHT - STYLE.PADDING)

            context.textAlign = 'left'
            context.font = '22px sans-serif'
            context.fillStyle = 'white'
            const eq = gamestate.equipment.length === 0 ? 'None' : gamestate.equipment.join(', ')
            context.fillText(`Equipment: ${eq}`, 0, -30)

            progress_bar(context, gamestate.hull_damage)
            
            context.restore()
        }

        {
            // Game over states
            if (gamestate.game_running_state === 'GAME_OVER_DEAD') {
                context.font = '120px sans-serif'
                context.fillStyle = '#800000'
                context.textAlign = "center"
                context.fillText(`GAME OVER`, SCREEN_WIDTH / 2, SCREEN_HEIGHT / 2)
            }
            if (gamestate.game_running_state === 'GAME_OVER_SUCCESS') {
                context.font = '120px sans-serif'
                context.fillStyle = 'white'
                context.textAlign = "center"
                context.fillText(`YOU MADE IT`, SCREEN_WIDTH / 2, SCREEN_HEIGHT / 2)
            }
        }
    }
}

/**
 * 
 * @param {any} context 
 * @param {number} width 
 */
function progress_bar(context, width) {
    context.strokeStyle = "white"            
    context.strokeRect(hull.x, hull.y, hull.width, hull.height)
    context.font = "22px sans-serif"
    context.fillStyle = 'white'
    context.fillText('Hull:', 0, 0)
    context.fillStyle = "green"
    context.fillRect(hull.x + PADDING, hull.y + PADDING, (width * 2) - (PADDING*2), hull.height - (PADDING*2))
}

module.exports = gameobject_module_ui