export const checkNewActivities = (news = [], old = []) => {
    console.log(news, 'NEWS');
    console.log(old, 'OLD');

    let addNews = news.filter(item => !old.some(i => i.id === item.id));

    let addOldNews = old.concat(addNews)

    console.log(addNews);
    console.log(addOldNews);

    const activities = !!old.length ? !!addNews.length ? addOldNews : old : news

    return activities
}