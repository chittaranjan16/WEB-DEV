function card(info){

    return(
        <article class="card">
            <div class="photo-box">
            <img
                class="photo"
                src={info.img}/>
            </div>

            <div class="footer">
            <div class="user">
                <div class="avatar-wrap">
                <img
                    class="avatar"
                    src={info.img}
                />
                <span class="dot"></span>
                </div>
                <div>
                <div class="handle">{info.username}</div>
                <div class="time">{info.time}</div>
                </div>
            </div>

            <button type="button" class="btn">+ Add member</button>
            </div>
        </article>
    )
}

export default card;
