//src/pages/FollowSuggestions

const users = [
    {
        name: 'Smashing Magazine',
        pens: 760,
        avatar: 'https://via.placeholder.com/50x50?text=S',
        thumbnails: [
            'https://via.placeholder.com/80x60?text=1',
            'https://via.placeholder.com/80x60?text=2',
            'https://via.placeholder.com/80x60?text=3'
        ]
    },
    {
        name: 'Gayane Gasparyan',
        pens: 28,
        avatar: 'https://via.placeholder.com/50x50?text=G',
        thumbnails: [
            'https://via.placeholder.com/80x60?text=A',
            'https://via.placeholder.com/80x60?text=B',
            'https://via.placeholder.com/80x60?text=C'
        ]
    }
];

export default function FollowSuggestions() {
    return (
        <div className="bg-[#0d0d0d] text-white p-8 min-h-screen">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">People to Follow</h2>
                <div className="flex gap-2">
                    <button className="px-3 py-1 bg-gray-700 rounded-full text-sm">Recent</button>
                    <button className="px-3 py-1 bg-gray-900 rounded-full text-sm">Top</button>
                </div>
            </div>

            <div className="text-center text-lg text-gray-300 mb-6">
                You aren't following anyone yet! Maybe you could find some people to follow in <span className="text-cyan-400 cursor-pointer hover:underline">Trending</span>?
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {users.map((user, index) => (
                    <div key={index} className="bg-[#1a1a1a] p-4 rounded-xl shadow-md">
                        <div className="flex items-center gap-3 mb-2">
                            <img src={user.avatar} alt="avatar" className="w-10 h-10 rounded-full" />
                            <div>
                                <h3 className="text-white font-semibold text-md">{user.name}</h3>
                                <p className="text-sm text-gray-400">{user.pens} Pens</p>
                            </div>
                            <button className="ml-auto bg-green-600 hover:bg-green-700 text-white px-3 py-1 text-sm rounded">
                                + Follow
                            </button>
                        </div>
                        <div className="flex gap-2 mt-3">
                            {user.thumbnails.map((thumb, i) => (
                                <img
                                    key={i}
                                    src={thumb}
                                    alt="pen preview"
                                    className="w-1/3 rounded-md object-cover h-20"
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
