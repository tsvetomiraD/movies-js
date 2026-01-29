export const editMovieTemplate = (data) => `
    <section id="edit-movie" data-id="${data.id}">
        <form class="text-center border border-light p-5" action="#" method="">
            <h1>Edit Movie</h1>
            <div class="form-group">
                <label for="title">Movie Title</label>
                <input id="title" type="text" class="form-control" placeholder="Movie Title" value="${data.title}" name="title">
            </div>
            <div class="form-group">
                <label for="description">Movie Description</label>
                <textarea class="form-control" placeholder="Movie Description..." name="description" ">${data.description}</textarea>
            </div>
            <div class="form-group">
                <label for="imageUrl">Image url</label>
                <input id="imageUrl" type="text" class="form-control" placeholder="Image Url" value="${data.img}" name="img">
            </div>
            <button type="submit" class="btn btn-primary">Submit</button>
        </form>
    </section>
`