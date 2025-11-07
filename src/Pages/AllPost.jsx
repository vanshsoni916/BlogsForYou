import React, { useEffect, useState } from 'react'
import { Container, Postcard } from "../components/index"
import appwriteService from "../appwrite/configr"


function AllPost() {
    const [posts, setPosts] = useState([]);
    useEffect(() => { }, [])

    appwriteService.getPosts([]).then((posts) => {
        if (posts) {
            setPosts(posts.rows)
        }
    })
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-2 w-1/4'>
                            <Postcard post={post} />
                        </div>
                    ))}

                </div>
            </Container>
        </div>
    )
}

export default AllPost
