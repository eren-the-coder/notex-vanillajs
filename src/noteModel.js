export class Note {
  constructor(id, title, description, createdAt, modifiedAt) {
    this._id = id || new Date().toString();
    this._title = title;
    this._description = description;
    this._createdAt = createdAt || new Date();
    this._modifiedAt = modifiedAt;
  }

  get id () {
    return this._id;
  }

  get title () {
    return this._title;
  }

  get description () {
    return this._description;
  }

  get createdAt () {
    return this._createdAt;
  }

  get modifiedAt () {
    return this._modifiedAt;
  }

  get formattedDate () {
    const includeTime = true, capitalize = false;
    
    const date = this.modifiedAt;
    const now = new Date();
    
    // Vérification de validité de la date
    if (isNaN(date.getTime())) {
      return "Date invalide";
    }
    
    // Calcul des différences
    const diffMs = now - date;
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);
    const diffWeek = Math.floor(diffDay / 7);
    const diffMonth = Math.floor(diffDay / 30);
    const diffYear = Math.floor(diffDay / 365);
    
    // Formatage de l'heure si nécessaire
    const formatTime = () => {
      if (!includeTime) return "";
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      return ` • ${hours}h${minutes}`;
    };
    
    // Moins d'une minute
    if (diffSec < 60) {
      return "à l'instant";
    }
    
    // Moins d'une heure
    if (diffMin < 60) {
      return `il y a ${diffMin} minute${diffMin > 1 ? 's' : ''}`;
    }
    
    // Moins de 24 heures
    if (diffHour < 24) {
      if (diffHour === 1) {
        return `il y a ${diffHour} heure`;
      }
      return `il y a ${diffHour} heure${diffHour > 1 ? 's' : ''}`;
    }
    
    // Hier
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    const isYesterday = 
      date.getDate() === yesterday.getDate() &&
      date.getMonth() === yesterday.getMonth() &&
      date.getFullYear() === yesterday.getFullYear();
    
    if (isYesterday) {
      const result = `hier${formatTime()}`;
      return capitalize ? result.charAt(0).toUpperCase() + result.slice(1) : result;
    }
    
    // Moins d'une semaine
    if (diffDay < 7) {
      // Pour aujourd'hui (cas improbable car déjà traité par "hier" mais gardé pour sécurité)
      if (diffDay === 0) {
        return `aujourd'hui${formatTime()}`;
      }
      return `il y a ${diffDay} jour${diffDay > 1 ? 's' : ''}`;
    }
    
    // Moins d'un mois
    if (diffWeek < 4) {
      if (diffWeek === 1) {
        return "il y a 1 semaine";
      }
      return `il y a ${diffWeek} semaine${diffWeek > 1 ? 's' : ''}`;
    }
    
    // Moins d'un an
    if (diffMonth < 12) {
      if (diffMonth === 1) {
        return "il y a 1 mois";
      }
      return `il y a ${diffMonth} mois`;
    }
    
    // Plus d'un an - format complet
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    
    if (diffYear === 1) {
      return `il y a 1 an`;
    }
    
    return `il y a ${diffYear} ans (${day}/${month}/${year})`;
  }

  toObject() {
    return {
      id: this._id,
      title: this._title,
      description: this._description,
      createdAt: this._createdAt,
      modifiedAt: this._modifiedAt
    };
  }
}